import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FALLBACK_CLASS,
  MESSAGE_SWIPE_ATTR,
  SEGMENT_CLASS,
  buildSegmentPlaybackKey,
  decorateMessageElement,
  findMessageElement,
  isMessageDecorated,
  parseSegmentPlaybackKey,
  removeMessageDecorations,
} from './message-decoration';

function createMessage(id: number, html: string) {
  document.body.innerHTML = `<div id="chat"><div class="mes" mesid="${id}" is_user="false"><div class="mes_text">${html}</div></div></div>`;
  return document.querySelector<HTMLElement>(`.mes[mesid="${id}"]`)!;
}

describe('message decoration', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('finds the official ST 1.18 message node', () => {
    createMessage(4, '你好');
    expect(findMessageElement(4)?.getAttribute('mesid')).toBe('4');
    expect(findMessageElement(9)).toBeNull();
  });

  it('wraps matching text once and ignores a second decorate', () => {
    const root = createMessage(1, '旁白 你好 结束');
    const handlers = {
      ensureAudio: vi.fn(async () => ({ blob: new Blob(['x']) })),
      downloadAudio: vi.fn(),
    };
    const playbacks = new Map();
    const first = decorateMessageElement(
      root,
      1,
      [{ index: 0, text: '你好', displayText: '你好', ttsText: '你好', char: '爱丽丝' }],
      handlers,
      playbacks,
    );
    const second = decorateMessageElement(
      root,
      1,
      [{ index: 0, text: '你好', displayText: '你好', ttsText: '你好', char: '爱丽丝' }],
      handlers,
      playbacks,
    );
    expect(first).toBe(1);
    expect(second).toBe(0);
    expect(root.querySelectorAll(`.${SEGMENT_CLASS}`)).toHaveLength(1);
    expect(isMessageDecorated(root)).toBe(true);
  });

  it('uses a fallback list when inline text cannot be found', () => {
    const root = createMessage(2, '完全不同的正文');
    decorateMessageElement(
      root,
      2,
      [{ index: 0, text: '你好', displayText: '你好', ttsText: '你好' }],
      { ensureAudio: vi.fn(async () => ({ blob: null })), downloadAudio: vi.fn() },
      new Map(),
    );
    expect(root.querySelector(`.${FALLBACK_CLASS}`)).not.toBeNull();
    expect(root.querySelector(`.${SEGMENT_CLASS}`)?.textContent).toContain('你好');
  });

  it('uses accessible icon actions and forces a single-segment regeneration', async () => {
    const root = createMessage(7, '你好');
    const ensureAudio = vi.fn(async (...args: unknown[]) => {
      const options = args[3] as { force?: boolean } | undefined;
      return { blob: new Blob([options?.force ? 'regenerated' : 'cached']) };
    });
    decorateMessageElement(
      root,
      7,
      [{ index: 0, text: '你好', displayText: '你好', ttsText: '你好' }],
      { ensureAudio, downloadAudio: vi.fn() },
      new Map(),
    );

    const download = root.querySelector<HTMLButtonElement>('[aria-label="下载这句语音"]');
    const regenerate = root.querySelector<HTMLButtonElement>('[aria-label="重新生成这句语音"]');
    expect(download?.querySelector('svg')).not.toBeNull();
    expect(regenerate?.querySelector('svg')).not.toBeNull();

    regenerate?.click();
    await vi.waitFor(() => expect(ensureAudio).toHaveBeenCalledTimes(1));
    expect(ensureAudio.mock.calls[0]?.[3]).toEqual({ force: true });
    expect(root.querySelector(`.${SEGMENT_CLASS}`)?.classList.contains('is-ready')).toBe(true);
  });

  it('parses swipe-scoped playback keys and rejects invalid ones', () => {
    expect(buildSegmentPlaybackKey(5, 2, 1)).toBe('5:2:1');
    expect(parseSegmentPlaybackKey('5:2:1')).toEqual({
      message_id: 5,
      swipe_id: 2,
      index: 1,
    });
    expect(parseSegmentPlaybackKey('5:2')).toBeNull();
    expect(parseSegmentPlaybackKey('a:b:c')).toBeNull();
  });

  it('re-decorates when the swipe candidate changes', () => {
    const root = createMessage(5, '第一句');
    const playbacks = new Map();
    decorateMessageElement(
      root,
      5,
      [{ index: 0, text: '第一句', displayText: '第一句', ttsText: '第一句' }],
      { ensureAudio: vi.fn(async () => ({ blob: null })), downloadAudio: vi.fn() },
      playbacks,
      0,
    );
    expect(root.getAttribute(MESSAGE_SWIPE_ATTR)).toBe('0');
    expect(buildSegmentPlaybackKey(5, 0, 0)).toBe('5:0:0');

    root.querySelector('.mes_text')!.textContent = '第二句';
    const mounted = decorateMessageElement(
      root,
      5,
      [{ index: 0, text: '第二句', displayText: '第二句', ttsText: '第二句' }],
      { ensureAudio: vi.fn(async () => ({ blob: null })), downloadAudio: vi.fn() },
      playbacks,
      1,
    );
    expect(mounted).toBe(1);
    expect(root.getAttribute(MESSAGE_SWIPE_ATTR)).toBe('1');
    expect(root.querySelector(`.${SEGMENT_CLASS}`)?.textContent).toContain('第二句');
    expect(isMessageDecorated(root, 0)).toBe(false);
    expect(isMessageDecorated(root, 1)).toBe(true);
  });

  it('removes decorations and rendered flags', () => {
    const root = createMessage(3, '你好');
    decorateMessageElement(
      root,
      3,
      [{ index: 0, text: '你好', displayText: '你好', ttsText: '你好' }],
      { ensureAudio: vi.fn(async () => ({ blob: null })), downloadAudio: vi.fn() },
      new Map(),
    );
    removeMessageDecorations(root);
    expect(root.querySelector(`.${SEGMENT_CLASS}`)).toBeNull();
    expect(isMessageDecorated(root)).toBe(false);
  });

  it('shows a specific error on both controls, retries, pauses and resumes via the indicator', async () => {
    const root = createMessage(1, '重试');
    const reason = 'Fish Audio 请求失败：请求频率限制';
    const ensureAudio = vi
      .fn()
      .mockResolvedValueOnce({ blob: null, errorMessage: reason })
      .mockResolvedValue({ blob: new Blob(['ok']) });
    const audios: FakeAudio[] = [];
    class FakeAudio {
      onplay?: () => void;
      onpause?: () => void;
      onended?: () => void;
      constructor() {
        audios.push(this);
      }
      play = vi.fn(async () => this.onplay?.());
      pause = vi.fn(() => this.onpause?.());
    }
    vi.stubGlobal('Audio', FakeAudio);
    vi.stubGlobal('URL', { createObjectURL: () => 'blob:fake', revokeObjectURL: vi.fn() });
    try {
      decorateMessageElement(
        root,
        1,
        [{ index: 0, text: '重试', displayText: '重试', ttsText: '重试' }],
        { ensureAudio, downloadAudio: vi.fn() },
        new Map(),
      );
      const segment = root.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)!;
      const icon = segment.querySelector<HTMLElement>('.tavern-multi-tts-indicator')!;
      icon.click();
      await vi.waitFor(() => expect(icon.textContent).toBe('⚠'));
      for (const element of [icon, segment]) {
        expect(element.title).toBe(reason);
        expect(element.getAttribute('aria-label')).toBe(reason);
      }
      icon.click();
      await vi.waitFor(() => expect(icon.textContent).toBe('⏸'));
      for (const element of [icon, segment]) {
        expect(element.title).not.toContain(reason);
        expect(element.getAttribute('aria-label')).not.toContain(reason);
      }
      icon.click();
      expect(audios[0].pause).toHaveBeenCalledTimes(1);
      expect(icon.textContent).toBe('▶');
      icon.click();
      expect(audios[0].play).toHaveBeenCalledTimes(2);
      expect(ensureAudio).toHaveBeenCalledTimes(2);
      audios[0].onended?.();
      expect(segment.classList.contains('is-ready')).toBe(true);
      icon.click();
      await vi.waitFor(() => expect(icon.textContent).toBe('⏸'));
      expect(ensureAudio).toHaveBeenCalledTimes(3);
      audios[1].onended?.();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('does not mark a cancelled ensure as an error', async () => {
    const root = createMessage(6, '你好');
    decorateMessageElement(
      root,
      6,
      [{ index: 0, text: '你好', displayText: '你好', ttsText: '你好' }],
      { ensureAudio: vi.fn(async () => ({ cancelled: true })), downloadAudio: vi.fn() },
      new Map(),
    );
    root.querySelector<HTMLElement>(`.${SEGMENT_CLASS}`)?.click();
    await Promise.resolve();
    await Promise.resolve();
    expect(root.querySelector(`.${SEGMENT_CLASS}`)?.classList.contains('is-error')).toBe(false);
  });

  it('hides Fish Audio and MiniMax tags split outside <q> quotes without touching narration', () => {
    const root = createMessage(
      8,
      '<p>[sigh]<q>「ああ、残念ながらね。バッチリ見えてるよ」</q>（啊，遗憾的是呢。看得一清二楚哦）</p>' +
        '<p>他低声道：[voice drops, cold] <q>「我只问最后一遍。[pause]你到底是谁？」</q> [sigh] 空气凝固了。</p>' +
        '<p>(laughs) <q>「你好呀！」</q></p>',
    );
    decorateMessageElement(
      root,
      8,
      [
        {
          index: 0,
          text: '[sigh]「ああ、残念ながらね。バッチリ見えてるよ」',
          displayText: '「ああ、残念ながらね。バッチリ見えてるよ」',
          ttsText: '[sigh]「ああ、残念ながらね。バッチリ見えてるよ」',
          char: '卡卡西',
        },
        {
          index: 1,
          text: '[voice drops, cold]「我只问最后一遍。[pause]你到底是谁？」[sigh]',
          displayText: '「我只问最后一遍。你到底是谁？」',
          ttsText: '[voice drops, cold]「我只问最后一遍。[pause]你到底是谁？」[sigh]',
          char: '卡卡西',
        },
        {
          index: 2,
          text: '(laughs)「你好呀！」',
          displayText: '「你好呀！」',
          ttsText: '(laughs)「你好呀！」',
          char: '爱丽丝',
        },
      ],
      { ensureAudio: vi.fn(async () => ({ blob: new Blob(['x']) })), downloadAudio: vi.fn() },
      new Map(),
    );

    expect(root.querySelector(`.${FALLBACK_CLASS}`)).toBeNull();
    expect(root.querySelectorAll(`.${SEGMENT_CLASS}`)).toHaveLength(3);
    const text = root.querySelector('.mes_text')!.textContent!;
    expect(text).not.toContain('[sigh]');
    expect(text).not.toContain('[voice drops, cold]');
    expect(text).not.toContain('[pause]');
    expect(text).not.toContain('(laughs)');
    expect(text).toContain('「ああ、残念ながらね。バッチリ見えてるよ」');
    expect(text).toContain('（啊，遗憾的是呢。看得一清二楚哦）');
    expect(text).toContain('他低声道：');
    expect(text).toContain('「我只问最后一遍。你到底是谁？」');
    expect(text).toContain('空气凝固了。');
    expect(text).toContain('「你好呀！」');
  });

  it('keeps non-stripped text adjacent to <q> untouched', () => {
    const root = createMessage(9, '<p>[中文提示]<q>「你好」</q></p>');
    decorateMessageElement(
      root,
      9,
      [
        {
          index: 0,
          text: '[中文提示]「你好」',
          displayText: '[中文提示]「你好」',
          ttsText: '[中文提示]「你好」',
        },
      ],
      { ensureAudio: vi.fn(async () => ({ blob: new Blob(['x']) })), downloadAudio: vi.fn() },
      new Map(),
    );
    expect(root.querySelector('.mes_text')?.textContent).toContain('[中文提示]');
  });
});
