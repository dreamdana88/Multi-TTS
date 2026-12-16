import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp, nextTick } from 'vue';
import { DEFAULT_EXTENSION_SETTINGS } from './extension-settings';
import SettingsPanel from './settings-panel.vue';

const style_css = readFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), 'style.css'),
  'utf8',
);

function mountPanel(
  settings = DEFAULT_EXTENSION_SETTINGS,
  onSettingsChange: (next: typeof DEFAULT_EXTENSION_SETTINGS) => void = () => undefined,
) {
  document.body.innerHTML = '<div id="root"></div>';
  const app = createApp(SettingsPanel, {
    displayName: 'Tavern Multi-TTS',
    version: '1.0.0',
    settings,
    onSettingsChange,
  });
  app.mount('#root');
  return app;
}

describe('settings panel UI', () => {
  let app: ReturnType<typeof createApp> | null = null;

  afterEach(() => {
    app?.unmount();
    app = null;
    document.body.innerHTML = '';
  });

  it('shows mapping empty state, engine tabs, and auto-save status', () => {
    app = mountPanel();
    const text = document.body.textContent ?? '';
    expect(text).toContain('还没有角色映射');
    expect(text).toContain('<say char="角色名">');
    expect(text).toContain('＋添加第一个角色');
    expect(text).toContain('映射方案（可选）');
    expect(text).toContain('方案名称');
    expect(text).toContain('角色映射会自动保存');
    expect(text).toContain('✓ 所有修改已自动保存');
    expect(text).toContain('尚未检查');
    expect(document.querySelectorAll('[role="tab"]')).toHaveLength(4);
  });

  it('keeps all engine tabs on one compact row and names MiniMax regions by market', () => {
    app = mountPanel();
    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    expect(tabs.map((tab) => tab.textContent?.trim())).toEqual([
      'MiniMax',
      'GSVI',
      'Index',
      'Fish',
    ]);
    expect(tabs.map((tab) => tab.getAttribute('aria-label'))).toEqual([
      'MiniMax',
      'GSVI',
      'IndexTTS',
      'Fish Audio',
    ]);
    expect(document.body.textContent).toContain('国内');
    expect(document.body.textContent).not.toContain('北京');
    expect(style_css).toMatch(
      /\.mtts-tabs \{[\s\S]*grid-template-columns: repeat\(4, minmax\(0, 1fr\)\)/,
    );
    const mobile_css = style_css.split('@media (max-width: 520px)')[1] ?? '';
    expect(mobile_css).not.toMatch(/\.mtts-tabs[\s\S]{0,80}grid-template-columns:\s*1fr/);
  });

  it('adds a mapping card and hides the empty state', async () => {
    app = mountPanel();
    const add = Array.from(document.querySelectorAll('button')).find((node) =>
      node.textContent?.includes('添加第一个角色'),
    );
    expect(add).toBeTruthy();
    add?.click();
    await nextTick();
    expect(document.body.textContent).not.toContain('还没有角色映射');
    expect(document.querySelector('.mtts-mapping-card')).not.toBeNull();
  });

  it('shows an editable IndexTTS inject template on the IndexTTS tab', () => {
    app = mountPanel({ ...DEFAULT_EXTENSION_SETTINGS, ttsEngine: 'index_tts' });
    const textarea = document.querySelector<HTMLTextAreaElement>('.mtts-inject-template');
    expect(textarea?.readOnly).toBe(false);
    expect(textarea?.value).toContain('总则：');
    expect(textarea?.value).toContain('情绪规则：');
    expect(textarea?.value).toContain('emo="怒:0.35"');
    expect(textarea?.value).not.toContain('(laughs), (chuckle)');
  });

  it('shows IndexTTS duration and emotion weight sliders', () => {
    app = mountPanel({ ...DEFAULT_EXTENSION_SETTINGS, ttsEngine: 'index_tts' });
    const text = document.body.textContent ?? '';
    expect(text).toContain('时长系数 1.00');
    expect(text).toContain('快 ← 不变 → 慢');
    expect(text).toContain('情感权重 0.80');
  });

  it('keeps MiniMax inject template editable', () => {
    app = mountPanel();
    const textarea = document.querySelector<HTMLTextAreaElement>('.mtts-inject-template');
    expect(textarea?.readOnly).toBe(false);
    expect(textarea?.value).toContain('(laughs), (chuckle)');
    expect(textarea?.value).not.toContain('情绪规则：');
  });

  it('shows Fish Audio fields and its independent prompt template', () => {
    app = mountPanel({ ...DEFAULT_EXTENSION_SETTINGS, ttsEngine: 'fish_audio' });
    const text = document.body.textContent ?? '';
    expect(text).toContain('Fish Audio');
    expect(text).toContain('尚未检查');
    expect(text).not.toContain('Fish Bridge');
    expect(text).toContain('可从 Fish Audio 音色页面复制模型 ID');
    const models = document.querySelector<HTMLOptionElement>(
      'option[value="s3-pro-free"]',
    )!.parentElement!;
    expect(Array.from(models.children, (node) => node.textContent?.trim())).toEqual([
      'S3 Pro Free',
      'S3 Pro',
      'Drama 3',
    ]);
    expect((models as HTMLSelectElement).value).toBe('s3-pro-free');
    expect(text).toContain('音量 0.00 dB');
    const textarea = document.querySelector<HTMLTextAreaElement>('.mtts-inject-template');
    expect(textarea?.value).toContain('[whispers softly]');
    expect(textarea?.value).toContain('[voice drops, cold]');
    expect(textarea?.value).not.toContain('(laughs), (chuckle)');
  });

  it.each(['minimax', 'fish_audio', 'local_gsvi'] as const)(
    'toggles only the local %s secret without saving',
    async (ttsEngine) => {
      const save = vi.fn();
      app = mountPanel({ ...DEFAULT_EXTENSION_SETTINGS, ttsEngine }, save);
      await nextTick();
      save.mockClear();
      const input = document.querySelector<HTMLInputElement>('.mtts-secret-row input')!;
      const toggle = document.querySelector<HTMLButtonElement>('.mtts-secret-row button')!;
      expect(input.type).toBe('password');
      expect(toggle.textContent?.trim()).toBe('显示');
      toggle.click();
      await nextTick();
      expect(input.type).toBe('text');
      expect(toggle.textContent?.trim()).toBe('隐藏');
      toggle.click();
      await nextTick();
      expect(input.type).toBe('password');
      expect(save).not.toHaveBeenCalled();
    },
  );

  it('keeps mapping presets out of the primary mapping section', () => {
    app = mountPanel();
    const mapping = document.querySelector('#mtts-mapping-title')?.closest('.mtts-section');
    expect(mapping?.textContent).not.toContain('方案名称');
    expect(mapping?.textContent).not.toContain('保存当前方案');
    expect(document.body.textContent).toContain('保存当前方案');
  });
});
