import { createAudioCacheKey, getCachedAudio, setCachedAudio } from '../audio-cache';
import {
  buildAudioFilename,
  downloadBlob,
  stopCurrentPlayback,
  type PlaybackHandle,
} from '../audio-playback';
import { createTtsAdapter, isTtsRequestError } from '../engines';
import type { ExtensionSettings } from '../extension-settings';
import { LOG_PREFIX } from '../extension-meta';
import {
  applyPromptInjection,
  clearPromptInjection,
  type PromptInjectionHost,
} from '../prompt-injection';
import { resolveAutoAppliedMappings } from '../settings-panel/mapping-presets';
import type { ChatTarget } from '../sillytavern-context';
import { extractSaySegments } from './say-parser';
import { buildTtsInputText, normalizeSayTextForDisplay } from './interjection';
import { createSynthesisQueue } from './prefetch-queue';
import {
  buildSegmentPlaybackKey,
  decorateMessageElement,
  findMessageElement,
  isMessageDecorated,
  parseSegmentPlaybackKey,
  removeMessageDecorations,
  type EnsureAudioOptions,
  type EnsureAudioResult,
} from './message-decoration';
import type { SayEmotion } from './say-parser';
import {
  buildAudioCacheKeyInput,
  buildSynthesisRequest,
  hasCharacterMapping,
} from './synthesis-request';

export type ChatMessageRecord = {
  mes?: string;
  is_user?: boolean;
  is_system?: boolean;
  swipe_id?: number;
};

export type ChatEventSource = {
  on(event_name: string, listener: (...args: unknown[]) => void): unknown;
  removeListener(event_name: string, listener: (...args: unknown[]) => void): unknown;
};

export type ChatRuntimeHost = PromptInjectionHost & {
  getSettings(): ExtensionSettings;
  getCurrentChatTarget?(): ChatTarget | null;
  syncChatTarget?(target: ChatTarget | null, settings?: ExtensionSettings): void;
  getChatMessage(message_id: number): ChatMessageRecord | null;
  findMessageElement(message_id: number): HTMLElement | null;
  eventSource: ChatEventSource;
  eventNames: {
    messageReceived: string;
    messageRendered: string;
    messageUpdated: string;
    messageSwiped: string;
    moreMessagesLoaded: string;
    chatChanged: string;
  };
  warn?(message: string): void;
};

const MAX_DOM_ATTEMPTS = 15;

export function createChatRuntime(host: ChatRuntimeHost) {
  const playbacks = new Map<string, PlaybackHandle>();
  const queue = createSynthesisQueue(() => settings().maxConcurrency);
  const timers = new Set<number>();
  const stops: Array<() => void> = [];
  let started = false;
  let conflict_warned = false;

  function settings() {
    return host.getSettings();
  }

  function warnConflictOnce() {
    if (conflict_warned || !document.querySelector('.minimax-tts-segment')) {
      return;
    }
    conflict_warned = true;
    host.warn?.('检测到旧酒馆助手 Multi-TTS 仍在装饰消息。请只启用其中一个，避免重复生成。');
  }

  function schedule(callback: () => void, delay: number) {
    const id = window.setTimeout(() => {
      timers.delete(id);
      callback();
    }, delay);
    timers.add(id);
  }

  async function ensureAudio(
    key: string,
    message_id: number,
    swipe_id: number,
    tts_text: string,
    segment_char?: string,
    emotion?: SayEmotion,
    options: EnsureAudioOptions & { background?: boolean } = {},
  ): Promise<EnsureAudioResult> {
    try {
      const current = settings();
      const request = buildSynthesisRequest(current, tts_text, segment_char, emotion);
      if (!request) {
        return { blob: null, errorMessage: '无法合成：请检查引擎必填配置和角色音色映射' };
      }
      const cache_input = buildAudioCacheKeyInput(current, tts_text, segment_char, emotion);
      return await queue.enqueue({
        message_id,
        swipe_id,
        segment_key: key,
        engine: request.engine,
        ...options,
        async lookup(signal) {
          const cache_key = await createAudioCacheKey(cache_input);
          const cached = options.force || signal.aborted ? null : await getCachedAudio(cache_key);
          return { cache_key, cached };
        },
        async run(cache_key, signal, claimWrite) {
          const adapter = createTtsAdapter(request.engine);
          const blob = await adapter.synthesize({ ...request, signal });
          if (signal.aborted) return { cancelled: true };
          if (!claimWrite()) return { blob };
          try {
            await setCachedAudio(cache_key, blob);
          } catch {
            console.warn(`${LOG_PREFIX} 写入语音缓存失败，本次音频仍可使用`);
          }
          return { blob };
        },
      });
    } catch (error) {
      if (isTtsRequestError(error)) {
        if (error.code === 'cancelled') return { cancelled: true };
        return { blob: null, errorMessage: error.message };
      }
      return { blob: null, errorMessage: '语音合成失败，请检查服务连接后重试' };
    }
  }

  function resolveSwipeId(message: ChatMessageRecord, root: HTMLElement | null) {
    if (typeof message.swipe_id === 'number' && Number.isFinite(message.swipe_id)) {
      return message.swipe_id;
    }
    const from_dom = Number(root?.getAttribute('swipeid'));
    return Number.isFinite(from_dom) ? from_dom : 0;
  }

  function stopPlaybacksForOtherSwipes(message_id: number, swipe_id: number) {
    for (const [key, handle] of playbacks) {
      const parsed = parseSegmentPlaybackKey(key);
      if (parsed && parsed.message_id === message_id && parsed.swipe_id !== swipe_id) {
        handle.stop();
        playbacks.delete(key);
      }
    }
  }

  function stopPlaybacksForMessage(message_id: number) {
    for (const [key, handle] of playbacks) {
      const parsed = parseSegmentPlaybackKey(key);
      if (parsed && parsed.message_id === message_id) {
        handle.stop();
        playbacks.delete(key);
      }
    }
  }

  function domMatchesSwipe(message: ChatMessageRecord, root: HTMLElement, swipe_id: number) {
    if (typeof message.swipe_id !== 'number' || !Number.isFinite(message.swipe_id)) {
      return true;
    }
    const raw_dom = root.getAttribute('swipeid');
    if (raw_dom === null || raw_dom === '') {
      return true;
    }
    const from_dom = Number(raw_dom);
    return Number.isFinite(from_dom) && from_dom === swipe_id && from_dom === message.swipe_id;
  }

  function applySwipeSwitch(message_id: number, swipe_id: number) {
    queue.cancel((scope) => scope.message_id === message_id && scope.swipe_id !== swipe_id);
    stopPlaybacksForOtherSwipes(message_id, swipe_id);
    const root = host.findMessageElement(message_id) ?? findMessageElement(message_id);
    if (root) {
      removeMessageDecorations(root);
    }
  }

  function decorate(
    message_id: number,
    options: { attempt?: number; skipPrefetch?: boolean } = {},
  ) {
    const attempt = options.attempt ?? 0;
    const current = settings();
    if (!current.enabled) {
      return;
    }
    const message = host.getChatMessage(message_id);
    if (!message || message.is_user || message.is_system) {
      return;
    }
    const raw = typeof message.mes === 'string' ? message.mes : '';
    const say_segments = extractSaySegments(raw).filter((segment) =>
      hasCharacterMapping(current, segment.char),
    );
    const root = host.findMessageElement(message_id) ?? findMessageElement(message_id);
    if (say_segments.length === 0) {
      if (root) {
        removeMessageDecorations(root);
      }
      return;
    }

    if (!root) {
      if (attempt < MAX_DOM_ATTEMPTS) {
        schedule(() => decorate(message_id, { ...options, attempt: attempt + 1 }), 120);
      }
      return;
    }
    const swipe_id = resolveSwipeId(message, root);
    if (!domMatchesSwipe(message, root, swipe_id)) {
      if (attempt < MAX_DOM_ATTEMPTS) {
        schedule(() => decorate(message_id, { ...options, attempt: attempt + 1 }), 120);
      }
      return;
    }
    if (isMessageDecorated(root, swipe_id)) {
      return;
    }
    if (root.getAttribute('data-tavern-multi-tts-rendered') === 'true') {
      removeMessageDecorations(root);
    }
    stopPlaybacksForOtherSwipes(message_id, swipe_id);
    warnConflictOnce();

    const prepared = say_segments.map((segment) => ({
      ...segment,
      displayText: normalizeSayTextForDisplay(segment.text, current.ttsEngine),
      ttsText: buildTtsInputText(segment.text, current.ttsEngine),
    }));
    const should_prefetch = (index: number) => {
      if (options.skipPrefetch) {
        return false;
      }
      if (current.prefetchMode === 'auto_all') {
        return true;
      }
      if (current.prefetchMode === 'auto_first_n') {
        return index < current.prefetchFirstCount;
      }
      return false;
    };

    decorateMessageElement(
      root,
      message_id,
      prepared,
      {
        ensureAudio: async (segment, _display, tts_text, options) => {
          const key = buildSegmentPlaybackKey(message_id, swipe_id, segment.index);
          return await ensureAudio(
            key,
            message_id,
            swipe_id,
            tts_text,
            segment.char,
            segment.emotion,
            options,
          );
        },
        downloadAudio(blob, id, index) {
          const format = blob.type.toLowerCase().includes('wav') ? 'wav' : 'mp3';
          downloadBlob(blob, buildAudioFilename(id, index, format));
        },
      },
      playbacks,
      swipe_id,
    );

    prepared.forEach((segment, index) => {
      if (should_prefetch(index) && segment.ttsText) {
        void ensureAudio(
          buildSegmentPlaybackKey(message_id, swipe_id, segment.index),
          message_id,
          swipe_id,
          segment.ttsText,
          segment.char,
          segment.emotion,
          { background: true },
        );
      }
    });
  }

  function handleMessageEvent(...args: unknown[]) {
    const message_id = Number(args[0]);
    if (!Number.isFinite(message_id)) {
      return;
    }
    schedule(() => decorate(message_id), 0);
  }

  function handleMessageUpdated(...args: unknown[]) {
    const message_id = Number(args[0]);
    if (!Number.isFinite(message_id)) {
      return;
    }
    queue.cancel((scope) => scope.message_id === message_id);
    const root = host.findMessageElement(message_id) ?? findMessageElement(message_id);
    if (root) {
      removeMessageDecorations(root);
    }
    stopPlaybacksForMessage(message_id);
    schedule(() => decorate(message_id), 0);
  }

  function handleSwipeEvent(...args: unknown[]) {
    const message_id = Number(args[0]);
    if (!Number.isFinite(message_id)) {
      return;
    }
    const root = host.findMessageElement(message_id) ?? findMessageElement(message_id);
    const message = host.getChatMessage(message_id);
    const swipe_id = message ? resolveSwipeId(message, root) : 0;
    applySwipeSwitch(message_id, swipe_id);
    schedule(() => decorate(message_id, { skipPrefetch: true }), 0);
  }

  function decorateVisibleMessages(options: { skipPrefetch?: boolean } = {}) {
    document.querySelectorAll<HTMLElement>('#chat .mes[mesid]').forEach((node) => {
      const message_id = Number(node.getAttribute('mesid'));
      if (Number.isFinite(message_id)) {
        decorate(message_id, options);
      }
    });
  }

  function listen(event_name: string, listener: (...args: unknown[]) => void) {
    host.eventSource.on(event_name, listener);
    stops.push(() => host.eventSource.removeListener(event_name, listener));
  }

  function applyChatPreset() {
    const current = settings();
    const target = host.getCurrentChatTarget?.() ?? null;
    const applied = target ? resolveAutoAppliedMappings(current, target.key) : null;
    host.syncChatTarget?.(target, applied?.settings);
    return applied?.settings ?? current;
  }

  function start() {
    if (started) {
      return;
    }
    started = true;
    applyPromptInjection(host, applyChatPreset());
    listen(host.eventNames.messageReceived, handleMessageEvent);
    listen(host.eventNames.messageRendered, handleMessageEvent);
    listen(host.eventNames.messageUpdated, handleMessageUpdated);
    listen(host.eventNames.messageSwiped, handleSwipeEvent);
    listen(host.eventNames.moreMessagesLoaded, () => {
      decorateVisibleMessages({ skipPrefetch: true });
    });
    listen(host.eventNames.chatChanged, () => {
      clearDecorationsAndPlayback();
      applyPromptInjection(host, applyChatPreset());
      decorateVisibleMessages({ skipPrefetch: true });
    });
    decorateVisibleMessages({ skipPrefetch: true });
    console.info(`${LOG_PREFIX} chat runtime started`);
  }

  function stop() {
    stops.splice(0).forEach((stop) => stop());
    clearDecorationsAndPlayback();
    clearPromptInjection(host);
    started = false;
    console.info(`${LOG_PREFIX} chat runtime stopped`);
  }

  function clearDecorationsAndPlayback() {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers.clear();
    queue.cancel();
    playbacks.forEach((handle) => handle.stop());
    playbacks.clear();
    stopCurrentPlayback();
    removeMessageDecorations(document);
  }

  function syncInjection() {
    applyPromptInjection(host, settings());
  }

  function refreshDecorations() {
    clearDecorationsAndPlayback();
    if (settings().enabled) {
      decorateVisibleMessages({ skipPrefetch: true });
    }
  }

  function syncFromSettings() {
    syncInjection();
    refreshDecorations();
  }

  return { start, stop, syncFromSettings, syncInjection, refreshDecorations, decorate };
}
