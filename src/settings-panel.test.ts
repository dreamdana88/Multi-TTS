import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp, nextTick } from 'vue';
import { DEFAULT_EXTENSION_SETTINGS, parseExtensionSettings } from './extension-settings';
import * as playback from './audio-playback';
import SettingsPanel from './settings-panel.vue';

const style_css = readFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), 'style.css'),
  'utf8',
);

let panel: InstanceType<typeof SettingsPanel>;

function button(text: string) {
  return Array.from(document.querySelectorAll<HTMLButtonElement>('button')).find(
    (node) => node.textContent?.trim() === text,
  )!;
}

function selectPreset(name: string) {
  const select = Array.from(document.querySelectorAll<HTMLSelectElement>('select')).find((node) =>
    Array.from(node.options).some((option) => option.textContent === '请选择方案'),
  )!;
  select.value = name;
  select.dispatchEvent(new Event('change'));
}

function pickFile(input: HTMLInputElement, text: () => Promise<string>, size = 60) {
  Object.defineProperty(input, 'files', { configurable: true, value: [{ size, text }] });
  input.dispatchEvent(new Event('change'));
}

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
  panel = app.mount('#root') as InstanceType<typeof SettingsPanel>;
  return app;
}

describe('settings panel UI', () => {
  let app: ReturnType<typeof createApp> | null = null;

  afterEach(() => {
    app?.unmount();
    app = null;
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('binds and unbinds a card; removing a shared preset only removes that engine’s references', async () => {
    const save = vi.fn();
    const settings = parseExtensionSettings({
      characterMappingPresets: [
        { name: 'Daily', mappings: [{ characterName: '甲', minimaxVoiceId: 'a' }] },
      ],
      cardPresetBindings: { minimax: { 'group:2': 'Daily' }, fish_audio: { 'group:2': 'Daily' } },
    });
    app = mountPanel(settings, save);
    expect(document.body.textContent).toContain('当前未打开对话');
    expect(button('绑定选中方案到当前对话').disabled).toBe(true);
    panel.syncChatTarget({ key: 'char:a.png', name: '甲', kind: 'character' });
    await nextTick();
    expect(document.body.textContent).toContain('当前对话：甲 · 未绑定方案');
    selectPreset('Daily');
    await nextTick();
    expect(button('绑定选中方案到当前对话').disabled).toBe(false);
    button('绑定选中方案到当前对话').click();
    await nextTick();
    expect(document.body.textContent).toContain('已绑定方案：Daily');
    expect(save.mock.lastCall?.[0].cardPresetBindings.minimax).toEqual({
      'char:a.png': 'Daily',
      'group:2': 'Daily',
    });
    button('解除当前对话绑定').click();
    await nextTick();
    expect(button('解除当前对话绑定').disabled).toBe(true);
    expect(save.mock.lastCall?.[0].cardPresetBindings.minimax).toEqual({ 'group:2': 'Daily' });
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    button('删除方案').click();
    await nextTick();
    expect(save.mock.lastCall?.[0].cardPresetBindings).toMatchObject({
      minimax: {},
      fish_audio: { 'group:2': 'Daily' },
    });
    expect(Object.keys(save.mock.lastCall?.[0].cardPresetBindings.minimax)).toEqual([]);
    expect(save.mock.lastCall?.[0].characterMappingPresets).toEqual([]);
  });

  it('hydrates external mappings and target without saving or automatically applying on engine Tab click', async () => {
    const save = vi.fn();
    const settings = parseExtensionSettings({
      fishAudioCharacterMappings: [{ characterName: '原', fishAudioReferenceId: 'f' }],
      fishAudioCharacterMappingPresets: [
        { name: 'Fish', mappings: [{ characterName: '不同', fishAudioReferenceId: 'f2' }] },
      ],
      cardPresetBindings: { minimax: { 'group:2': 'Day' }, fish_audio: { 'group:2': 'Fish' } },
    });
    app = mountPanel(settings, save);
    await nextTick();
    save.mockClear();
    panel.syncChatTarget(
      { key: 'group:2', name: '群', kind: 'group' },
      {
        ...settings,
        characterMappings: [{ characterName: '新角色', minimaxVoiceId: 'v' }],
      },
    );
    await nextTick();
    expect(save).not.toHaveBeenCalled();
    const values = () =>
      Array.from(
        document.querySelectorAll<HTMLInputElement>('.mtts-mapping-card input'),
        (item) => item.value,
      );
    expect(values()).toContain('新角色');
    expect(document.body.textContent).toContain('当前对话：群 · 已绑定方案：Day');
    document.querySelector<HTMLButtonElement>('[role="tab"][aria-label="Fish Audio"]')!.click();
    await nextTick();
    expect(values()).toContain('原');
    expect(values()).not.toContain('不同');
    expect(document.body.textContent).toContain('已绑定方案：Fish');
    expect(save).toHaveBeenCalledTimes(1);
  });

  it('exports a JSON download and checks, confirms and resets the imported file input', async () => {
    const save = vi.fn();
    const download = vi.spyOn(playback, 'downloadBlob').mockImplementation(() => undefined);
    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValue(true);
    app = mountPanel(parseExtensionSettings({ apiKey: 'fixture' }), save);
    await nextTick();
    save.mockClear();
    button('导出方案配置').click();
    expect(download).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'application/json' }),
      'tavern_multi_tts_presets.json',
    );
    const input = document.querySelector<HTMLInputElement>('input[type=file]')!;
    const open = vi.spyOn(input, 'click').mockImplementation(() => undefined);
    button('导入方案配置').click();
    expect(open).toHaveBeenCalledOnce();
    const too_big = vi.fn();
    pickFile(input, too_big, 2 * 1024 * 1024 + 1);
    await nextTick();
    expect(too_big).not.toHaveBeenCalled();
    expect(document.body.textContent).toContain('超过 2 MB');
    pickFile(input, async () => 'bad');
    await vi.waitFor(() => expect(document.body.textContent).toContain('有效的 JSON'));
    expect(confirm).not.toHaveBeenCalled();
    const valid = async () =>
      JSON.stringify({
        format: 'tavern-multi-tts-presets',
        version: 1,
        engines: {
          minimax: {
            mappings: [{ characterName: '导入', minimaxVoiceId: 'safe' }],
            apiKey: 'ignored',
          },
        },
      });
    pickFile(input, valid);
    await vi.waitFor(() => expect(document.body.textContent).toContain('已取消导入'));
    expect(save).not.toHaveBeenCalled();
    pickFile(input, valid);
    await vi.waitFor(() => expect(save).toHaveBeenCalledTimes(1));
    expect(confirm).toHaveBeenLastCalledWith(
      expect.stringContaining('不会修改 API Key 或服务配置'),
    );
    expect(save.mock.lastCall?.[0]).toMatchObject({
      apiKey: 'fixture',
      characterMappings: [{ characterName: '导入', minimaxVoiceId: 'safe' }],
    });
    const reset = vi.spyOn(input, 'value', 'set');
    input.dispatchEvent(new Event('cancel'));
    expect(reset).toHaveBeenCalledWith('');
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
    expect(text).toContain('提前生成（不自动播放）');
    expect(text).toContain('手动点击再生成');
    expect(text).toContain('提前生成前 N 句');
    expect(text).not.toContain('自动预取');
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
    expect(text).toContain('情绪强度 0.80');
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
