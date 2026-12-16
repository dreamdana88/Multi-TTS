import { describe, expect, it } from 'vitest';
import { DEFAULT_EXTENSION_SETTINGS, parseExtensionSettings } from '../extension-settings';
import {
  deleteNamedPreset,
  duplicateNames,
  exportPresetConfig,
  mergePresetConfig,
  removePresetBindings,
  resolveAutoAppliedMappings,
  MAX_PRESET_IMPORT_BYTES,
  loadNamedPreset,
  saveNamedPreset,
  sortPresets,
} from './mapping-presets';

describe('mapping presets', () => {
  it('saves, overwrites, loads and deletes a named preset', () => {
    const first = saveNamedPreset([], 'A卡', [{ id: '1' }], false);
    expect(first).toMatchObject({ message: '已保存存档：A卡' });
    if ('error' in first) {
      throw new Error(first.error);
    }

    const blocked = saveNamedPreset(first.presets, 'A卡', [{ id: '2' }], false);
    expect(blocked).toEqual({ error: '存档「A卡」已存在' });

    const updated = saveNamedPreset(first.presets, 'A卡', [{ id: '2' }], true);
    expect(updated).toMatchObject({ message: '已更新存档：A卡' });
    if ('error' in updated) {
      throw new Error(updated.error);
    }

    expect(loadNamedPreset(updated.presets, 'A卡')).toEqual({ mappings: [{ id: '2' }] });
    const removed = deleteNamedPreset(updated.presets, 'A卡');
    expect(removed).toMatchObject({ message: '已删除存档：A卡' });
    if ('error' in removed) {
      throw new Error(removed.error);
    }
    expect(removed.presets).toEqual([]);
  });

  it('rejects empty names and empty mappings', () => {
    expect(saveNamedPreset([], '  ', [{ id: '1' }], false)).toEqual({ error: '请先填写存档名称' });
    expect(saveNamedPreset([], 'A卡', [], false)).toEqual({ error: '当前没有可保存的完整映射' });
    expect(loadNamedPreset([], '')).toEqual({ error: '请先选择存档' });
    expect(deleteNamedPreset([], '没有')).toEqual({ error: '未找到存档：没有' });
  });

  it('lists duplicate names and sorts presets', () => {
    expect(duplicateNames(['爱丽丝', '', '鲍勃', '爱丽丝'])).toEqual(['爱丽丝']);
    expect(
      sortPresets([
        { name: 'B', mappings: [] },
        { name: 'A', mappings: [] },
      ]).map((item) => item.name),
    ).toEqual(['A', 'B']);
  });
});
describe('portable presets and bindings', () => {
  const a = { characterName: '甲', minimaxVoiceId: 'a' };
  const b = { characterName: '乙', minimaxVoiceId: 'b' };
  const g = {
    characterName: '丙',
    gsviVoiceId: 'gsvi',
    gsviLanguage: 'ja',
    gsviEmotion: 'neutral',
  };
  const i = { characterName: '丁', indexTtsVoiceId: 'index', indexTtsLanguage: 'JA' };
  const f = { characterName: '戊', fishAudioReferenceId: 'fish' };
  const current = parseExtensionSettings({
    apiKey: 'minimax-test-value',
    fishAudioApiKey: 'fish-test-value',
    localGsviAuthToken: 'gsvi-test-value',
    groupId: 'group-test-value',
    indexTtsBaseUrl: 'http://example.invalid:3',
    localGsviBaseUrl: 'http://example.invalid:2',
    injectTemplate: 'custom prompt marker',
    characterMappings: [a],
    characterMappingPresets: [
      { name: '旧一', mappings: [a] },
      { name: '旧二', mappings: [a] },
    ],
    gsviCharacterMappings: [g],
    gsviCharacterMappingPresets: [{ name: '本地', mappings: [g] }],
    indexTtsCharacterMappings: [i],
    indexTtsCharacterMappingPresets: [{ name: 'Index', mappings: [i] }],
    fishAudioCharacterMappings: [f],
    fishAudioCharacterMappingPresets: [{ name: 'Fish', mappings: [f] }],
    cardPresetBindings: {
      minimax: { 'char:a.png': '旧一', 'group:5': '旧二', 'group:0': '悬空' },
      local_gsvi: { 'char:a.png': '本地' },
      index_tts: { 'char:a.png': 'Index' },
      fish_audio: { 'group:5': 'Fish' },
    },
  });
  function file(engines: Record<string, unknown>) {
    return JSON.stringify({ format: 'tavern-multi-tts-presets', version: 1, engines });
  }

  it('resolves only the active engine and skips equal, unbound and dangling cases', () => {
    expect(resolveAutoAppliedMappings(current, 'char:a.png')).toBeNull();
    expect(resolveAutoAppliedMappings(current, 'group:0')).toBeNull();
    expect(resolveAutoAppliedMappings(current, 'group:3')).toBeNull();
    const local = { ...current, ttsEngine: 'local_gsvi' as const, gsviCharacterMappings: [] };
    expect(resolveAutoAppliedMappings(local, 'char:a.png')).toEqual({
      settings: { ...local, gsviCharacterMappings: [g] },
      presetName: '本地',
    });
    const result = resolveAutoAppliedMappings({ ...current, characterMappings: [b] }, 'group:5');
    expect(result?.settings.characterMappings).toEqual([a]);
    expect(result?.settings.characterMappings[0]).not.toBe(
      current.characterMappingPresets[1].mappings[0],
    );
    expect(removePresetBindings(current.cardPresetBindings.minimax, '旧二')).toEqual({
      'char:a.png': '旧一',
      'group:0': '悬空',
    });
  });

  it('exports only explicit per-engine mapping fields, even on objects with extras', () => {
    const payload = exportPresetConfig(
      {
        ...current,
        characterMappings: [
          { ...a, ...{ apiKey: 'extra-key', baseUrl: 'extra-url', text: 'chat-text' } },
        ],
      },
      new Date('2026-12-16T00:00:00Z'),
    );
    expect(payload).toMatchObject({
      format: 'tavern-multi-tts-presets',
      version: 1,
      exportedAt: '2026-12-16T00:00:00.000Z',
      engines: {
        minimax: {
          mappings: [a],
          presets: current.characterMappingPresets,
          bindings: current.cardPresetBindings.minimax,
        },
        local_gsvi: { mappings: [g] },
        index_tts: { mappings: [i] },
        fish_audio: { mappings: [f] },
      },
    });
    for (const engine of Object.values(payload.engines))
      expect(Object.keys(engine)).toEqual(['mappings', 'presets', 'bindings']);
    const json = JSON.stringify(payload);
    for (const text of [
      'apiKey',
      'fishAudioApiKey',
      'localGsviAuthToken',
      'groupId',
      'baseUrl',
      'injectTemplate',
      'example.invalid',
      'test-value',
      'extra-key',
      'extra-url',
      'chat-text',
      'custom prompt marker',
    ]) {
      expect(json).not.toContain(text);
    }
    const imported = mergePresetConfig(DEFAULT_EXTENSION_SETTINGS, json);
    expect(imported).toMatchObject({
      counts: { engines: 4, mappings: 4, presets: 5, bindings: 5 },
      settings: {
        characterMappings: [a],
        gsviCharacterMappings: [g],
        indexTtsCharacterMappings: [i],
        fishAudioCharacterMappings: [f],
      },
    });
  });

  it('merges names and stable keys, drops dangling bindings, and leaves omitted engines and secrets alone', () => {
    const result = mergePresetConfig(
      current,
      file({
        minimax: {
          mappings: [],
          presets: [
            { name: '旧一', mappings: [b] },
            { name: '新增', mappings: [b] },
            { name: '旧二', mappings: [{ characterName: '不完整' }] },
          ],
          bindings: { 'char:a.png': '新增', 'char:b.png': '旧二', 'group:8': '没有' },
          apiKey: 'bad',
        },
        fish_audio: {
          mappings: [
            {},
            { characterName: '新 Fish', fishAudioReferenceId: 'ok', fishAudioApiKey: 'bad' },
          ],
          presets: [],
          bindings: {},
        },
        future: { mappings: [{}] },
      }).replace('"engines":', '"apiKey":"bad","localGsviBaseUrl":"bad","engines":'),
    );
    if ('error' in result) throw new Error(result.error);
    expect(result.counts).toEqual({ engines: 2, mappings: 1, presets: 2, bindings: 2 });
    expect(result.settings).toEqual({
      ...current,
      characterMappingPresets: [
        { name: '旧一', mappings: [b] },
        { name: '旧二', mappings: [a] },
        { name: '新增', mappings: [b] },
      ],
      fishAudioCharacterMappings: [{ characterName: '新 Fish', fishAudioReferenceId: 'ok' }],
      cardPresetBindings: {
        ...current.cardPresetBindings,
        minimax: { 'char:a.png': '新增', 'group:5': '旧二', 'char:b.png': '旧二' },
      },
    });
    expect(current.cardPresetBindings.minimax['char:a.png']).toBe('旧一');
  });

  it.each([
    ['{', '有效的 JSON'],
    [JSON.stringify({ format: 'other', version: 1, engines: {} }), '不是 Multi-TTS'],
    [
      JSON.stringify({ format: 'tavern-multi-tts-presets', version: '1', engines: {} }),
      '不支持此方案配置版本',
    ],
    [file({ minimax: { presets: {} } }), '结构无效'],
    [file({ minimax: { mappings: [{}], bindings: { 'group:x': '不存在' } } }), '没有有效的映射'],
    ['甲'.repeat(Math.ceil(MAX_PRESET_IMPORT_BYTES / 3)), '超过 2 MB'],
  ])('rejects invalid or oversized import %#', (json, reason) => {
    expect(mergePresetConfig(current, json)).toEqual({ error: expect.stringContaining(reason) });
  });
});
