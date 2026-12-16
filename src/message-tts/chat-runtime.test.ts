import { afterEach, describe, expect, it, vi } from 'vitest';
import { clearDefaultAudioCache, getCachedAudio, setCachedAudio } from '../audio-cache';
import { playAudioBlob } from '../audio-playback';
import { TtsRequestError } from '../engines';
import { DEFAULT_EXTENSION_SETTINGS } from '../extension-settings';
import { PROMPT_INJECTION_ID } from '../prompt-injection';
import { MESSAGE_SWIPE_ATTR, SEGMENT_CLASS, buildSegmentPlaybackKey } from './message-decoration';
import { createChatRuntime, type ChatMessageRecord, type ChatRuntimeHost } from './chat-runtime';

type SynthesisCall = {
  text: string;
  voiceId?: string;
  signal?: AbortSignal;
  emotion?: Record<string, number>;
};

const { synthesize, playback_stop, download_blob } = vi.hoisted(() => ({
  synthesize: vi.fn<(request: SynthesisCall) => Promise<Blob>>(async () => new Blob(['audio'])),
  playback_stop: vi.fn(),
  download_blob: vi.fn(),
}));

vi.mock('../engines', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../engines')>();
  return {
    ...actual,
    createTtsAdapter: () => ({
      id: 'minimax',
      checkHealth: vi.fn(),
      listVoices: vi.fn(),
      synthesize,
    }),
  };
});

vi.mock('../audio-cache', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../audio-cache')>();
  return {
    ...actual,
    getCachedAudio: vi.fn(actual.getCachedAudio),
    setCachedAudio: vi.fn(actual.setCachedAudio),
  };
});

vi.mock('../audio-playback', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../audio-playback')>();
  return {
    ...actual,
    playAudioBlob: vi.fn(() => ({
      stop: playback_stop,
      pause: vi.fn(),
      resume: vi.fn(async () => undefined),
      restart: vi.fn(async () => undefined),
      getState: () => 'playing' as const,
    })),
    downloadBlob: download_blob,
  };
});

type ChatState = Record<number, ChatMessageRecord>;

function mappedSettings() {
  return {
    apiKey: 'k',
    groupId: 'g',
    voiceId: 'default-voice',
    characterMappings: [{ characterName: '爱丽丝', minimaxVoiceId: 'mapped-voice' }],
  };
}

function indexTtsMappedSettings() {
  return {
    ttsEngine: 'index_tts' as const,
    indexTtsBaseUrl: 'http://127.0.0.1:7860',
    indexTtsVoiceId: 'default-voice',
    indexTtsLanguage: 'ZH' as const,
    indexTtsCharacterMappings: [
      { characterName: '爱丽丝', indexTtsVoiceId: 'alice-voice', indexTtsLanguage: 'ZH' as const },
      { characterName: '鲍勃', indexTtsVoiceId: 'bob-voice', indexTtsLanguage: 'EN' as const },
    ],
  };
}

function createHost(
  overrides: Partial<ChatRuntimeHost> = {},
  chat: ChatState = {
    1: {
      mes: '旁白 <say char="爱丽丝">你好</say>',
      is_user: false,
      is_system: false,
      swipe_id: 0,
    },
  },
) {
  const listeners = new Map<string, Set<(...args: unknown[]) => void>>();
  const prompts = new Map<string, string>();
  const settings = {
    ...DEFAULT_EXTENSION_SETTINGS,
    enabled: true,
    prefetchMode: 'manual' as const,
  };
  const host: ChatRuntimeHost = {
    getSettings: () => settings,
    getChatMessage: (id) => chat[id] ?? null,
    findMessageElement: (id) => document.querySelector<HTMLElement>(`.mes[mesid="${id}"]`),
    setExtensionPrompt(key, value) {
      prompts.set(key, value);
    },
    deleteExtensionPrompt(key) {
      prompts.delete(key);
    },
    eventSource: {
      on(name, listener) {
        const bucket = listeners.get(name) ?? new Set<(...args: unknown[]) => void>();
        bucket.add(listener);
        listeners.set(name, bucket);
      },
      removeListener(name, listener) {
        listeners.get(name)?.delete(listener);
      },
    },
    eventNames: {
      messageReceived: 'message_received',
      messageRendered: 'character_message_rendered',
      messageUpdated: 'message_updated',
      messageSwiped: 'message_swiped',
      moreMessagesLoaded: 'more_messages_loaded',
      chatChanged: 'chat_id_changed',
    },
    warn: vi.fn(),
    ...overrides,
  };
  return { host, listeners, prompts, settings, chat };
}

function mountChat(html: string) {
  document.body.innerHTML = `<div id="chat">${html}</div>`;
}

function messageHtml(id: number, text: string, swipe_id = 0) {
  return `<div class="mes" mesid="${id}" is_user="false" swipeid="${swipe_id}"><div class="mes_text">${text}</div></div>`;
}

function emit(
  listeners: Map<string, Set<(...args: unknown[]) => void>>,
  name: string,
  ...args: unknown[]
) {
  listeners.get(name)?.forEach((listener) => listener(...args));
}

function applySwipe(
  chat: ChatState,
  message_id: number,
  swipe_id: number,
  mes: string,
  display: string,
) {
  chat[message_id] = {
    ...chat[message_id],
    mes,
    swipe_id,
    is_user: false,
    is_system: false,
  };
  const root = document.querySelector<HTMLElement>(`.mes[mesid="${message_id}"]`);
  root?.setAttribute('swipeid', String(swipe_id));
  const text = root?.querySelector('.mes_text');
  if (text) {
    text.textContent = display;
  }
}

function segmentKeys() {
  return Array.from(
    document.querySelectorAll<HTMLElement>(`.${SEGMENT_CLASS}`),
    (node) => node.dataset.tavernMultiTtsKey,
  );
}

async function flushTimers() {
  await vi.runAllTimersAsync();
  await Promise.resolve();
  await Promise.resolve();
}

describe('createChatRuntime', () => {
  let runtime: ReturnType<typeof createChatRuntime> | null = null;

  afterEach(async () => {
    runtime?.stop();
    runtime = null;
    document.body.innerHTML = '';
    vi.useRealTimers();
    await Promise.resolve();
    await Promise.resolve();
    await clearDefaultAudioCache();
    vi.mocked(getCachedAudio).mockClear();
    vi.mocked(setCachedAudio).mockClear();
    vi.restoreAllMocks();
    synthesize.mockReset();
    synthesize.mockImplementation(async () => new Blob(['audio']));
    playback_stop.mockClear();
    download_blob.mockClear();
    vi.mocked(playAudioBlob).mockClear();
  });

  function startPrefetch(
    groups: string[][],
    overrides: Partial<typeof DEFAULT_EXTENSION_SETTINGS> = {},
  ) {
    const chat: ChatState = {};
    const state = createHost({}, chat);
    Object.assign(state.settings, mappedSettings(), {
      prefetchMode: 'auto_all',
      maxConcurrency: 1,
      ...overrides,
    });
    runtime = createChatRuntime(state.host);
    runtime.start();
    mountChat(
      groups
        .map((lines, i) => {
          chat[i + 1] = { mes: lines.map((line) => `<say>${line}</say>`).join(''), swipe_id: 0 };
          return messageHtml(i + 1, lines.join(''));
        })
        .join(''),
    );
    groups.forEach((_, i) => emit(state.listeners, 'message_received', i + 1));
    return state;
  }

  function holdSynthesis() {
    const pending: Array<(blob: Blob) => void> = [];
    synthesize.mockImplementation(() => new Promise((resolve) => pending.push(resolve)));
    return pending;
  }

  it.each(['chat_id_changed', 'stop', 'refreshDecorations'])(
    'cancels one active and two queued lines on %s without dispatching the others',
    async (action) => {
      const pending = holdSynthesis();
      const { listeners } = startPrefetch([['第一', '第二', '第三']]);
      await vi.waitFor(() => expect(getCachedAudio).toHaveBeenCalledTimes(3));
      expect(synthesize).toHaveBeenCalledTimes(1);
      if (action === 'stop') runtime!.stop();
      else if (action === 'refreshDecorations') runtime!.refreshDecorations();
      else emit(listeners, action);
      expect(synthesize.mock.calls[0][0].signal?.aborted).toBe(true);
      pending[0](new Blob(['late']));
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(synthesize).toHaveBeenCalledTimes(1);
      expect(setCachedAudio).not.toHaveBeenCalled();
    },
  );

  it.each(['chat_id_changed', 'stop', 'refreshDecorations'])(
    'clears both a pending DOM retry and a delayed render event on %s',
    async (action) => {
      vi.useFakeTimers();
      const { host, settings, listeners } = createHost();
      Object.assign(settings, mappedSettings(), { prefetchMode: 'auto_all' });
      runtime = createChatRuntime(host);
      runtime.start();
      runtime.decorate(1);
      emit(listeners, 'character_message_rendered', 1);
      expect(vi.getTimerCount()).toBe(2);
      if (action === 'stop') runtime.stop();
      else if (action === 'refreshDecorations') runtime.refreshDecorations();
      else emit(listeners, action);
      expect(vi.getTimerCount()).toBe(0);
      mountChat(messageHtml(1, '你好'));
      await flushTimers();
      expect(segmentKeys()).toEqual([]);
      expect(synthesize).not.toHaveBeenCalled();
    },
  );

  it.each(['message_updated', 'message_swiped'])(
    'cancels just the affected message on %s',
    async (event) => {
      const pending = holdSynthesis();
      const { listeners, chat } = startPrefetch([['旧一', '旧二'], ['保留']]);
      await vi.waitFor(() => expect(getCachedAudio).toHaveBeenCalledTimes(3));
      expect(synthesize.mock.calls[0][0].text).toBe('旧一');
      applySwipe(chat, 1, event === 'message_swiped' ? 1 : 0, '无台词', '无台词');
      emit(listeners, event, 1);
      expect(synthesize.mock.calls[0][0].signal?.aborted).toBe(true);
      pending[0](new Blob(['late']));
      await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(2));
      expect(synthesize.mock.calls[1][0].text).toBe('保留');
      expect(synthesize.mock.calls[1][0].signal?.aborted).toBe(false);
      pending[1](new Blob(['ok']));
      await vi.waitFor(() => expect(setCachedAudio).toHaveBeenCalledTimes(1));
    },
  );

  it.each([
    ['minimax', 2, 2],
    ['fish_audio', 3, 3],
    ['index_tts', 3, 1],
    ['local_gsvi', 3, 1],
  ] as const)('limits %s across two messages', async (ttsEngine, maxConcurrency, expected) => {
    let active = 0;
    let peak = 0;
    synthesize.mockImplementation(async () => {
      peak = Math.max(peak, ++active);
      await new Promise((resolve) => setTimeout(resolve, 12));
      active--;
      return new Blob(['test']);
    });
    startPrefetch(
      [
        ['甲一', '甲二', '甲三'],
        ['乙一', '乙二', '乙三'],
      ],
      {
        ttsEngine,
        maxConcurrency,
        indexTtsVoiceId: 'voice',
        localGsviBaseUrl: 'http://127.0.0.1:9000',
        localGsviModel: 'model',
        localGsviEmotion: 'neutral',
        fishAudioApiKey: 'mock',
        fishAudioReferenceId: 'voice',
      },
    );
    await vi.waitFor(() => expect(setCachedAudio).toHaveBeenCalledTimes(6));
    expect(peak).toBe(expected);
    expect(synthesize.mock.calls.map(([request]) => request.text)).toEqual([
      '甲一',
      '甲二',
      '甲三',
      '乙一',
      '乙二',
      '乙三',
    ]);
  });

  it('reuses the active prefetch for playback and download, then honors an actual cache clear', async () => {
    const pending = holdSynthesis();
    startPrefetch([['同句']]);
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));
    const segment = document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)!;
    const download = segment.querySelector<HTMLButtonElement>('[aria-label="下载这句语音"]')!;
    segment.click();
    download.click();
    await vi.waitFor(() => expect(getCachedAudio).toHaveBeenCalledTimes(3));
    expect(synthesize.mock.calls[0][0].signal?.aborted).toBe(false);
    const blob = new Blob(['mp3'], { type: 'audio/mpeg' });
    pending[0](blob);
    await vi.waitFor(() =>
      expect(download_blob).toHaveBeenCalledWith(blob, 'tavern_multi_tts_1_0.mp3'),
    );
    expect(vi.mocked(playAudioBlob).mock.calls[0][0]).toBe(blob);
    expect(synthesize).toHaveBeenCalledTimes(1);
    await clearDefaultAudioCache();
    download.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(2));
    pending[1](blob);
    await vi.waitFor(() => expect(download_blob).toHaveBeenCalledTimes(2));
  });

  it('uses the selected Local-GSVI WAV response on the download control', async () => {
    const wav = new Blob(['wav'], { type: 'audio/x-wav' });
    synthesize.mockResolvedValueOnce(wav);
    startPrefetch([['本地']], {
      ttsEngine: 'local_gsvi',
      localGsviBaseUrl: 'http://127.0.0.1:9000',
      localGsviModel: 'model',
      localGsviEmotion: 'neutral',
      localGsviFormat: 'wav',
      prefetchMode: 'manual',
    });
    await vi.waitFor(() => expect(segmentKeys()).toHaveLength(1));
    document.querySelector<HTMLButtonElement>('[aria-label="下载这句语音"]')!.click();
    await vi.waitFor(() =>
      expect(download_blob).toHaveBeenCalledWith(wav, 'tavern_multi_tts_1_0.wav'),
    );
    expect(synthesize.mock.calls[0][0]).toMatchObject({ engine: 'local_gsvi', format: 'wav' });
  });

  it('promotes the fifth line before other queued prefetch without resending it', async () => {
    const pending = holdSynthesis();
    startPrefetch([['一', '二', '三', '四', '五']]);
    await vi.waitFor(() => expect(getCachedAudio).toHaveBeenCalledTimes(5));
    document.querySelectorAll<HTMLElement>('.tavern-multi-tts-indicator')[4].click();
    await vi.waitFor(() => expect(getCachedAudio).toHaveBeenCalledTimes(6));
    for (let i = 0; i < 5; i++) {
      await vi.waitFor(() => expect(pending).toHaveLength(i + 1));
      pending[i](new Blob(['ok']));
    }
    await vi.waitFor(() => expect(setCachedAudio).toHaveBeenCalledTimes(5));
    expect(synthesize.mock.calls.map(([request]) => request.text)).toEqual([
      '一',
      '五',
      '二',
      '三',
      '四',
    ]);
  });

  it('only replaces the previous regeneration, never its ordinary prefetch', async () => {
    const pending = holdSynthesis();
    startPrefetch([['重做']], { maxConcurrency: 3 });
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));
    const button = document.querySelector<HTMLButtonElement>('[aria-label="重新生成这句语音"]')!;
    button.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(2));
    button.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(3));
    expect(getCachedAudio).toHaveBeenCalledTimes(1);
    expect(synthesize.mock.calls.map(([request]) => request.signal?.aborted)).toEqual([
      false,
      true,
      false,
    ]);
    pending[0](new Blob(['normal']));
    pending[1](new Blob(['cancelled']));
    pending[2](new Blob(['regen']));
    await vi.waitFor(() => expect(setCachedAudio).toHaveBeenCalledTimes(2));
  });

  it('keeps a completed regeneration when the older ordinary request returns later', async () => {
    const pending = holdSynthesis();
    startPrefetch([['重做']], { maxConcurrency: 2 });
    await vi.waitFor(() => expect(pending).toHaveLength(1));
    const segment = document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)!;
    segment.click();
    await vi.waitFor(() => expect(getCachedAudio).toHaveBeenCalledTimes(2));
    segment.querySelector<HTMLButtonElement>('[aria-label="重新生成这句语音"]')!.click();
    await vi.waitFor(() => expect(pending).toHaveLength(2));
    const updated = new Blob(['regenerated'], { type: 'audio/mpeg' });
    pending[1](updated);
    await vi.waitFor(() => expect(setCachedAudio).toHaveBeenCalledTimes(1));
    const ordinary = new Blob(['ordinary']);
    pending[0](ordinary);
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(1));
    expect(vi.mocked(playAudioBlob).mock.calls[0][0]).toBe(ordinary);
    segment.querySelector<HTMLButtonElement>('[aria-label="下载这句语音"]')!.click();
    await vi.waitFor(() => expect(download_blob).toHaveBeenCalledTimes(1));
    expect(download_blob.mock.calls[0][0]).toBe(updated);
    expect(setCachedAudio).toHaveBeenCalledTimes(1);
  });

  it('still returns a playable blob on cache write failure and warns without sensitive details', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.mocked(setCachedAudio).mockRejectedValueOnce(new Error('private details'));
    const blob = new Blob(['playable']);
    synthesize.mockResolvedValueOnce(blob);
    startPrefetch([['缓存']], { prefetchMode: 'manual' });
    await vi.waitFor(() => expect(segmentKeys()).toHaveLength(1));
    document.querySelector<HTMLElement>('.tavern-multi-tts-indicator')!.click();
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(1));
    expect(vi.mocked(playAudioBlob).mock.calls[0][0]).toBe(blob);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('缓存'));
    expect(JSON.stringify(warn.mock.calls)).not.toContain('private details');
    expect(document.querySelector('.is-error')).toBeNull();
  });

  it('shows configuration and adapter errors but never unknown exception details', async () => {
    const { settings } = startPrefetch([['重试']], { prefetchMode: 'manual', apiKey: '' });
    await vi.waitFor(() => expect(segmentKeys()).toHaveLength(1));
    const icon = document.querySelector<HTMLElement>('.tavern-multi-tts-indicator')!;
    icon.click();
    await vi.waitFor(() => expect(icon.title).toContain('必填配置'));
    expect(synthesize).not.toHaveBeenCalled();
    settings.apiKey = 'mock';
    synthesize
      .mockRejectedValueOnce(new Error('private stack'))
      .mockRejectedValueOnce(
        new TtsRequestError('Fish Audio 请求失败：余额或套餐不可用', 'http', 402),
      );
    icon.click();
    await vi.waitFor(() => expect(icon.title).toContain('检查服务连接'));
    expect(icon.title).not.toContain('private');
    icon.click();
    await vi.waitFor(() => expect(icon.title).toContain('余额或套餐不可用'));
    icon.click();
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(1));
    expect(icon.title).not.toContain('套餐');
  });

  it('decorates an assistant message once and cleans listeners on stop', async () => {
    vi.useFakeTimers();
    mountChat(messageHtml(1, '旁白 你好'));
    const { host, listeners, prompts, settings } = createHost();
    Object.assign(settings, mappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();
    expect(prompts.has(PROMPT_INJECTION_ID)).toBe(true);
    expect(listeners.get('message_swiped')?.size).toBe(1);
    expect(listeners.get('more_messages_loaded')?.size).toBe(1);

    emit(listeners, 'character_message_rendered', 1);
    await flushTimers();
    expect(document.querySelectorAll(`.${SEGMENT_CLASS}`)).toHaveLength(1);

    emit(listeners, 'character_message_rendered', 1);
    await flushTimers();
    expect(document.querySelectorAll(`.${SEGMENT_CLASS}`)).toHaveLength(1);

    runtime.stop();
    runtime = null;
    expect(listeners.get('character_message_rendered')?.size ?? 0).toBe(0);
    expect(listeners.get('message_swiped')?.size ?? 0).toBe(0);
    expect(listeners.get('more_messages_loaded')?.size ?? 0).toBe(0);
    expect(prompts.has(PROMPT_INJECTION_ID)).toBe(false);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
  });

  it('skips user messages', async () => {
    vi.useFakeTimers();
    mountChat(messageHtml(2, '你好'));
    const { host, listeners } = createHost({
      getChatMessage: () => ({ mes: '<say char="我">你好</say>', is_user: true }),
    });
    runtime = createChatRuntime(host);
    runtime.start();
    emit(listeners, 'message_received', 2);
    await flushTimers();
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
  });

  it('first generate decorates mapped lines and prefetches them once', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">你好</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings(), { prefetchMode: 'auto_all' });
    runtime = createChatRuntime(host);
    runtime.start();

    mountChat(messageHtml(1, '你好', 0));
    emit(listeners, 'message_received', 1);
    emit(listeners, 'character_message_rendered', 1);
    await flushTimers();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));

    expect(segmentKeys()).toEqual([buildSegmentPlaybackKey(1, 0, 0)]);
    expect(synthesize.mock.calls[0]?.[0]).toEqual(
      expect.objectContaining({
        text: '你好',
        voiceId: 'mapped-voice',
      }),
    );
  });

  it('regenerates only the clicked sentence and bypasses its cached audio', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">第一句</say><say char="爱丽丝">第二句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    const { host, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings());
    mountChat(messageHtml(1, '第一句第二句', 0));
    runtime = createChatRuntime(host);
    runtime.start();

    const first = document.querySelectorAll<HTMLElement>(`.${SEGMENT_CLASS}`)[0];
    first?.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));

    first?.querySelector<HTMLButtonElement>('[aria-label="重新生成这句语音"]')?.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(2));

    expect(synthesize.mock.calls.map((call) => call[0].text)).toEqual(['第一句', '第一句']);
    expect(document.querySelectorAll(`.${SEGMENT_CLASS}`)).toHaveLength(2);
  });

  it('silently skips unmapped chars and still decorates mapped lines in the same reply', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">你好</say><say char="路人">走开</say><say>旁白句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings(), { prefetchMode: 'auto_all' });
    runtime = createChatRuntime(host);
    runtime.start();

    mountChat(messageHtml(1, '你好走开旁白句', 0));
    emit(listeners, 'character_message_rendered', 1);
    await flushTimers();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(2));

    const texts = Array.from(
      document.querySelectorAll('.tavern-multi-tts-text'),
      (node) => node.textContent,
    );
    expect(texts).toEqual(['你好', '旁白句']);
    expect(document.body.textContent).toContain('走开');
    expect(synthesize.mock.calls.map((call) => call[0].text).sort()).toEqual(['你好', '旁白句']);
    expect(host.warn).not.toHaveBeenCalled();
  });

  it('re-decorates after consecutive swipe changes with swipe-scoped playback keys', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">第一句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings());
    mountChat(messageHtml(1, '第一句', 0));
    runtime = createChatRuntime(host);
    runtime.start();
    expect(segmentKeys()).toEqual([buildSegmentPlaybackKey(1, 0, 0)]);
    expect(document.querySelector('.mes')?.getAttribute(MESSAGE_SWIPE_ATTR)).toBe('0');

    applySwipe(chat, 1, 1, '<say char="爱丽丝">第二句</say>', '第二句');
    emit(listeners, 'message_swiped', 1);
    await flushTimers();
    expect(segmentKeys()).toEqual([buildSegmentPlaybackKey(1, 1, 0)]);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)?.textContent).toContain('第二句');

    applySwipe(chat, 1, 2, '<say char="爱丽丝">第三句</say>', '第三句');
    emit(listeners, 'message_swiped', 1);
    await flushTimers();
    expect(segmentKeys()).toEqual([buildSegmentPlaybackKey(1, 2, 0)]);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)?.textContent).toContain('第三句');
    expect(synthesize).not.toHaveBeenCalled();
  });

  it('restores a previous swipe without resynthesizing and stops the old playback handle', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">第一句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings(), { prefetchMode: 'auto_all' });
    runtime = createChatRuntime(host);
    runtime.start();

    mountChat(messageHtml(1, '第一句', 0));
    emit(listeners, 'character_message_rendered', 1);
    await flushTimers();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));

    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(1));
    expect(playback_stop).not.toHaveBeenCalled();

    applySwipe(chat, 1, 1, '<say char="爱丽丝">第二句</say>', '第二句');
    emit(listeners, 'message_swiped', 1);
    expect(playback_stop).toHaveBeenCalledTimes(1);
    await flushTimers();
    expect(playback_stop).toHaveBeenCalledTimes(1);
    expect(segmentKeys()).toEqual([buildSegmentPlaybackKey(1, 1, 0)]);
    expect(synthesize).toHaveBeenCalledTimes(1);

    applySwipe(chat, 1, 0, '<say char="爱丽丝">第一句</say>', '第一句');
    emit(listeners, 'message_swiped', 1);
    await flushTimers();
    expect(segmentKeys()).toEqual([buildSegmentPlaybackKey(1, 0, 0)]);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)?.textContent).toContain('第一句');

    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(2));
    expect(synthesize).toHaveBeenCalledTimes(1);
  });

  it('decorates history loaded later without prefetching uncached lines', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      4: {
        mes: '<say char="爱丽丝">当前句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings(), { prefetchMode: 'auto_all' });
    mountChat(messageHtml(4, '当前句', 0));
    runtime = createChatRuntime(host);
    runtime.start();
    expect(segmentKeys()).toEqual([buildSegmentPlaybackKey(4, 0, 0)]);
    expect(synthesize).not.toHaveBeenCalled();

    chat[1] = {
      mes: '<say char="爱丽丝">历史句</say>',
      is_user: false,
      swipe_id: 0,
    };
    document.querySelector('#chat')?.insertAdjacentHTML('afterbegin', messageHtml(1, '历史句', 0));
    emit(listeners, 'more_messages_loaded');
    emit(listeners, 'more_messages_loaded');
    await flushTimers();

    expect(segmentKeys().sort()).toEqual([
      buildSegmentPlaybackKey(1, 0, 0),
      buildSegmentPlaybackKey(4, 0, 0),
    ]);
    expect(synthesize).not.toHaveBeenCalled();

    document.querySelector<HTMLElement>(`.mes[mesid="1"] .${SEGMENT_CLASS}`)?.click();
    await flushTimers();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));
    expect(synthesize.mock.calls[0]?.[0]).toEqual(expect.objectContaining({ text: '历史句' }));
  });

  it('reuses cache for a history line that was generated earlier', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      5: {
        mes: '<say char="爱丽丝">同一句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings(), { prefetchMode: 'auto_all' });
    runtime = createChatRuntime(host);
    runtime.start();

    mountChat(messageHtml(5, '同一句', 0));
    emit(listeners, 'character_message_rendered', 5);
    await flushTimers();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));

    chat[2] = {
      mes: '<say char="爱丽丝">同一句</say>',
      is_user: false,
      swipe_id: 0,
    };
    document.querySelector('#chat')?.insertAdjacentHTML('afterbegin', messageHtml(2, '同一句', 0));
    emit(listeners, 'more_messages_loaded');
    await flushTimers();

    document.querySelector<HTMLElement>(`.mes[mesid="2"] .${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(1));
    expect(synthesize).toHaveBeenCalledTimes(1);
  });

  it('clears decorations and playback when the extension is disabled', async () => {
    vi.useFakeTimers();
    mountChat(messageHtml(1, '你好', 0));
    const { host, settings } = createHost();
    Object.assign(settings, mappedSettings(), { prefetchMode: 'auto_all' });
    runtime = createChatRuntime(host);
    runtime.start();
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).not.toBeNull();

    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(1));
    const synthesize_calls = synthesize.mock.calls.length;
    settings.enabled = false;
    runtime.syncFromSettings();
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
    expect(playback_stop).toHaveBeenCalled();
    expect(synthesize).toHaveBeenCalledTimes(synthesize_calls);
  });

  it('re-decorates visible messages after mappings are added, changed, or removed', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">你好</say><say char="鲍勃">嗨</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    mountChat(messageHtml(1, '你好嗨', 0));
    const { host, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings(), { prefetchMode: 'auto_all' });
    runtime = createChatRuntime(host);
    runtime.start();
    expect(
      Array.from(document.querySelectorAll('.tavern-multi-tts-text'), (node) => node.textContent),
    ).toEqual(['你好']);

    settings.characterMappings = [
      { characterName: '爱丽丝', minimaxVoiceId: 'mapped-voice' },
      { characterName: '鲍勃', minimaxVoiceId: 'bob-voice' },
    ];
    runtime.syncFromSettings();
    expect(
      Array.from(document.querySelectorAll('.tavern-multi-tts-text'), (node) => node.textContent),
    ).toEqual(['你好', '嗨']);

    settings.characterMappings = [{ characterName: '鲍勃', minimaxVoiceId: 'bob-voice' }];
    runtime.syncFromSettings();
    expect(
      Array.from(document.querySelectorAll('.tavern-multi-tts-text'), (node) => node.textContent),
    ).toEqual(['嗨']);

    settings.characterMappings = [];
    runtime.syncFromSettings();
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
    expect(synthesize).not.toHaveBeenCalled();
  });

  it('refreshes visible messages after a mapping preset is loaded', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">你好</say>',
        is_user: false,
        swipe_id: 0,
      },
      2: {
        mes: '<say char="鲍勃">历史</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    mountChat(`${messageHtml(2, '历史', 0)}${messageHtml(1, '你好', 0)}`);
    const { host, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings(), { prefetchMode: 'auto_all' });
    runtime = createChatRuntime(host);
    runtime.start();
    expect(document.querySelector(`.mes[mesid="1"] .${SEGMENT_CLASS}`)).not.toBeNull();
    expect(document.querySelector(`.mes[mesid="2"] .${SEGMENT_CLASS}`)).toBeNull();

    settings.characterMappings = [{ characterName: '鲍勃', minimaxVoiceId: 'bob-voice' }];
    runtime.syncFromSettings();
    expect(document.querySelector(`.mes[mesid="1"] .${SEGMENT_CLASS}`)).toBeNull();
    expect(document.querySelector(`.mes[mesid="2"] .${SEGMENT_CLASS}`)).not.toBeNull();
    expect(synthesize).not.toHaveBeenCalled();
  });

  it('syncs prompt injection without rebuilding message decorations', async () => {
    vi.useFakeTimers();
    mountChat(messageHtml(1, '你好', 0));
    const { host } = createHost();
    Object.assign(host.getSettings(), mappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();
    const original = document.querySelector(`.${SEGMENT_CLASS}`);
    expect(original).not.toBeNull();
    runtime.syncInjection();
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBe(original);
  });

  it('discards an in-flight synthesis after disable and does not treat cancel as an error', async () => {
    vi.useFakeTimers();
    let finish: ((blob: Blob) => void) | undefined;
    synthesize.mockImplementation((request) => {
      return new Promise((resolve, reject) => {
        request.signal?.addEventListener('abort', () => {
          reject(new TtsRequestError('请求已取消', 'cancelled'));
        });
        finish = resolve;
      });
    });
    mountChat(messageHtml(1, '你好', 0));
    const { host, settings } = createHost();
    Object.assign(settings, mappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();

    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));
    expect(vi.mocked(playAudioBlob)).not.toHaveBeenCalled();

    settings.enabled = false;
    runtime.refreshDecorations();
    finish?.(new Blob(['late']));
    await flushTimers();

    expect(vi.mocked(playAudioBlob)).not.toHaveBeenCalled();
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
    expect(document.querySelector('.is-error')).toBeNull();
  });

  it('discards an in-flight synthesis when swipe or chat changes', async () => {
    vi.useFakeTimers();
    synthesize.mockImplementation((request) => {
      return new Promise((_resolve, reject) => {
        request.signal?.addEventListener('abort', () => {
          reject(new TtsRequestError('请求已取消', 'cancelled'));
        });
      });
    });
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">第一句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    mountChat(messageHtml(1, '第一句', 0));
    const { host, listeners } = createHost({}, chat);
    Object.assign(host.getSettings(), mappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();

    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));

    applySwipe(chat, 1, 1, '<say char="爱丽丝">第二句</say>', '第二句');
    emit(listeners, 'message_swiped', 1);
    await flushTimers();
    expect(vi.mocked(playAudioBlob)).not.toHaveBeenCalled();

    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(2));
    emit(listeners, 'chat_id_changed');
    await flushTimers();
    expect(vi.mocked(playAudioBlob)).not.toHaveBeenCalled();
  });

  it('clears and restores the extension prompt when the master switch changes', async () => {
    vi.useFakeTimers();
    mountChat(messageHtml(1, '你好', 0));
    const { host, prompts, settings } = createHost();
    Object.assign(settings, mappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();
    expect(prompts.has(PROMPT_INJECTION_ID)).toBe(true);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).not.toBeNull();

    settings.enabled = false;
    runtime.syncFromSettings();
    expect(prompts.has(PROMPT_INJECTION_ID)).toBe(false);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();

    settings.enabled = true;
    runtime.syncFromSettings();
    expect(prompts.has(PROMPT_INJECTION_ID)).toBe(true);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).not.toBeNull();
    expect(synthesize).not.toHaveBeenCalled();
  });

  it('does not inject when injectEnabled is off even if the master switch is on', async () => {
    vi.useFakeTimers();
    mountChat(messageHtml(1, '你好', 0));
    const { host, prompts, settings } = createHost();
    Object.assign(settings, mappedSettings(), { injectEnabled: false });
    runtime = createChatRuntime(host);
    runtime.start();
    expect(prompts.has(PROMPT_INJECTION_ID)).toBe(false);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).not.toBeNull();
  });

  it('stops old swipe playback immediately even when the new swipe has no speakable lines', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">第一句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    mountChat(messageHtml(1, '第一句', 0));
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();
    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(1));
    expect(playback_stop).not.toHaveBeenCalled();

    applySwipe(chat, 1, 1, '只有旁白', '只有旁白');
    emit(listeners, 'message_swiped', 1);
    expect(playback_stop).toHaveBeenCalledTimes(1);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
    await flushTimers();
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();

    applySwipe(chat, 1, 2, '<say char="路人">走开</say>', '走开');
    emit(listeners, 'message_swiped', 1);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();

    applySwipe(chat, 1, 3, '完全没有标签', '完全没有标签');
    emit(listeners, 'message_swiped', 1);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
  });

  it('does not decorate stale swipe text as the new swipe while the DOM is behind', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">第一句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    mountChat(messageHtml(1, '第一句', 0));
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, mappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();
    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(1));

    chat[1] = {
      ...chat[1],
      mes: '<say char="爱丽丝">第二句</say>',
      swipe_id: 1,
    };
    emit(listeners, 'message_swiped', 1);
    expect(playback_stop).toHaveBeenCalledTimes(1);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
    await flushTimers();
    expect(segmentKeys()).toEqual([]);

    applySwipe(chat, 1, 1, '<say char="爱丽丝">第二句</say>', '第二句');
    emit(listeners, 'message_swiped', 1);
    await flushTimers();
    expect(segmentKeys()).toEqual([buildSegmentPlaybackKey(1, 1, 0)]);
    expect(document.querySelector(`.${SEGMENT_CLASS}`)?.textContent).toContain('第二句');
  });

  it('keeps IndexTTS A/B blobs bound to their own play and download controls while serving them serially', async () => {
    vi.useFakeTimers();
    const blob_a = new Blob(['audio-A'], { type: 'audio/wav' });
    const blob_b = new Blob(['audio-B'], { type: 'audio/wav' });
    const pending = new Map<string, (blob: Blob) => void>();
    synthesize.mockImplementation((request) => {
      return new Promise((resolve) => {
        pending.set(String(request.voiceId), resolve);
      });
    });
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">你好</say><say char="鲍勃">嗨</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    mountChat(messageHtml(1, '你好嗨', 0));
    const { host, settings } = createHost({}, chat);
    Object.assign(settings, indexTtsMappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();

    const segments = Array.from(document.querySelectorAll<HTMLElement>(`.${SEGMENT_CLASS}`));
    const alice = segments.find((node) => node.textContent?.includes('你好'));
    const bob = segments.find((node) => node.textContent?.includes('嗨'));
    expect(alice?.dataset.tavernMultiTtsKey).toBe(buildSegmentPlaybackKey(1, 0, 0));
    expect(bob?.dataset.tavernMultiTtsKey).toBe(buildSegmentPlaybackKey(1, 0, 1));

    alice?.click();
    await vi.waitFor(() => expect(pending.has('alice-voice')).toBe(true));
    bob?.click();
    await vi.waitFor(() => expect(getCachedAudio).toHaveBeenCalledTimes(2));
    expect(pending.has('bob-voice')).toBe(false);
    pending.get('alice-voice')?.(blob_a);
    await vi.waitFor(() => expect(pending.has('bob-voice')).toBe(true));
    pending.get('bob-voice')?.(blob_b);
    await vi.waitFor(() =>
      expect(vi.mocked(playAudioBlob).mock.calls.map((call) => call[0])).toEqual([blob_a, blob_b]),
    );

    alice?.querySelector<HTMLElement>('.tavern-multi-tts-action')?.click();
    bob?.querySelector<HTMLElement>('.tavern-multi-tts-action')?.click();
    await flushTimers();
    await vi.waitFor(() => expect(download_blob).toHaveBeenCalledTimes(2));
    expect(download_blob).toHaveBeenCalledWith(blob_a, 'tavern_multi_tts_1_0.wav');
    expect(download_blob).toHaveBeenCalledWith(blob_b, 'tavern_multi_tts_1_1.wav');
  });

  it('keeps IndexTTS segment emotions bound through prefetch, play, and download', async () => {
    vi.useFakeTimers();
    const chat: ChatState = {
      1: {
        mes: [
          '<say char="爱丽丝">普通一句</say>',
          '<say char="爱丽丝" emo="怒:0.35">生气一句</say>',
          '<say char="爱丽丝">又普通</say>',
        ].join(''),
        is_user: false,
        swipe_id: 0,
      },
    };
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, indexTtsMappedSettings(), { prefetchMode: 'auto_all' as const });
    const blob_plain = new Blob(['plain'], { type: 'audio/wav' });
    const blob_angry = new Blob(['angry'], { type: 'audio/wav' });
    synthesize.mockImplementation(async (request) =>
      request.emotion?.怒 ? blob_angry : blob_plain,
    );
    runtime = createChatRuntime(host);
    runtime.start();
    mountChat(messageHtml(1, '普通一句生气一句又普通', 0));
    emit(listeners, 'character_message_rendered', 1);
    await flushTimers();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(3));
    expect(synthesize.mock.calls.map((call) => call[0].emotion)).toEqual([
      undefined,
      { 怒: 0.35 },
      undefined,
    ]);

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(`.${SEGMENT_CLASS}`));
    nodes[1]?.click();
    await vi.waitFor(() => expect(playAudioBlob).toHaveBeenCalledTimes(1));
    expect(vi.mocked(playAudioBlob).mock.calls.at(-1)?.[0]).toBe(blob_angry);
    nodes[1]?.querySelector<HTMLElement>('.tavern-multi-tts-action')?.click();
    await vi.waitFor(() => expect(download_blob).toHaveBeenCalledTimes(1));
    expect(download_blob.mock.calls.at(-1)?.[0]).toBe(blob_angry);
  });

  it('does not write a late IndexTTS swipe result back onto the old control', async () => {
    vi.useFakeTimers();
    let finish: ((blob: Blob) => void) | undefined;
    synthesize.mockImplementation(() => {
      return new Promise((resolve) => {
        finish = resolve;
      });
    });
    const chat: ChatState = {
      1: {
        mes: '<say char="爱丽丝">第一句</say>',
        is_user: false,
        swipe_id: 0,
      },
    };
    mountChat(messageHtml(1, '第一句', 0));
    const { host, listeners, settings } = createHost({}, chat);
    Object.assign(settings, indexTtsMappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();

    const first_key = document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.dataset
      .tavernMultiTtsKey;
    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));

    applySwipe(chat, 1, 1, '<say char="爱丽丝">第二句</say>', '第二句');
    emit(listeners, 'message_swiped', 1);
    await flushTimers();
    finish?.(new Blob(['stale-index-tts'], { type: 'audio/wav' }));
    await flushTimers();

    expect(vi.mocked(playAudioBlob)).not.toHaveBeenCalled();
    expect(document.querySelector(`[data-tavern-multi-tts-key="${first_key}"]`)).toBeNull();
    expect(document.querySelector('.is-ready')).toBeNull();
    expect(document.querySelector('.is-error')).toBeNull();
    expect(segmentKeys()).toEqual([buildSegmentPlaybackKey(1, 1, 0)]);
  });

  it('does not treat a cancelled IndexTTS request as a late playable result', async () => {
    vi.useFakeTimers();
    let finish: ((blob: Blob) => void) | undefined;
    synthesize.mockImplementation((request) => {
      return new Promise((resolve, reject) => {
        request.signal?.addEventListener('abort', () => {
          reject(new TtsRequestError('请求已取消', 'cancelled'));
        });
        finish = resolve;
      });
    });
    mountChat(messageHtml(1, '你好', 0));
    const { host, settings } = createHost();
    Object.assign(settings, indexTtsMappedSettings());
    runtime = createChatRuntime(host);
    runtime.start();

    document.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await vi.waitFor(() => expect(synthesize).toHaveBeenCalledTimes(1));
    settings.enabled = false;
    runtime.refreshDecorations();
    finish?.(new Blob(['late-index-tts'], { type: 'audio/wav' }));
    await flushTimers();

    expect(vi.mocked(playAudioBlob)).not.toHaveBeenCalled();
    expect(document.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
    expect(document.querySelector('.is-error')).toBeNull();
  });
});
it('applies an engine-bound preset at startup and chat changes before decoration and injection', () => {
  const b = { characterName: '鲍勃', minimaxVoiceId: 'bob' };
  const a = { characterName: '爱丽丝', minimaxVoiceId: 'alice' };
  mountChat(messageHtml(1, '你好 嗨'));
  const { host, settings, listeners, prompts } = createHost(
    {},
    {
      1: { mes: '<say char="爱丽丝">你好</say><say char="鲍勃">嗨</say>', swipe_id: 0 },
    },
  );
  Object.assign(settings, mappedSettings(), {
    characterMappings: [b],
    characterMappingPresets: [
      { name: '卡', mappings: [a] },
      { name: '群', mappings: [b] },
    ],
    cardPresetBindings: {
      ...DEFAULT_EXTENSION_SETTINGS.cardPresetBindings,
      minimax: { 'char:alice.png': '卡', 'group:7': '群' },
    },
  });
  let target = {
    key: 'char:alice.png',
    name: '爱丽丝',
    kind: 'character' as 'character' | 'group',
  };
  host.getCurrentChatTarget = () => target;
  const sync = vi.fn<NonNullable<ChatRuntimeHost['syncChatTarget']>>((_, next) => {
    if (next) Object.assign(settings, next);
  });
  host.syncChatTarget = sync;
  const runtime = createChatRuntime(host);
  const texts = () =>
    Array.from(document.querySelectorAll('.tavern-multi-tts-text'), (node) => node.textContent);
  try {
    runtime.start();
    expect(sync).toHaveBeenCalledTimes(1);
    expect(settings.characterMappings).toEqual([a]);
    expect(prompts.get(PROMPT_INJECTION_ID)).toContain('爱丽丝');
    expect(texts()).toEqual(['你好']);
    target = { key: 'group:7', name: '群', kind: 'group' };
    emit(listeners, 'chat_id_changed');
    expect(sync).toHaveBeenCalledTimes(2);
    expect(settings.characterMappings).toEqual([b]);
    expect(prompts.get(PROMPT_INJECTION_ID)).toContain('鲍勃');
    expect(texts()).toEqual(['嗨']);
    target = { key: 'char:none.png', name: '未绑定', kind: 'character' };
    emit(listeners, 'chat_id_changed');
    expect(sync).toHaveBeenLastCalledWith(target, undefined);
    expect(settings.characterMappings).toEqual([b]);
    expect(texts()).toEqual(['嗨']);
  } finally {
    runtime.stop();
    document.body.innerHTML = '';
  }
});
