import {
  MAPPING_ENGINES,
  MAPPING_FIELDS,
  parseExtensionSettings,
  parsePresetBindings,
  type ExtensionSettings,
} from '../extension-settings';

export type NamedPreset<T> = {
  name: string;
  mappings: T[];
};

export function duplicateNames(names: string[]): string[] {
  const counts = new Map<string, number>();
  names.forEach((name) => {
    const trimmed = name.trim();
    if (!trimmed) {
      return;
    }
    counts.set(trimmed, (counts.get(trimmed) ?? 0) + 1);
  });
  return [...counts.entries()].filter(([, count]) => count > 1).map(([name]) => name);
}

export function sortPresets<T>(presets: Array<NamedPreset<T>>): Array<NamedPreset<T>> {
  return [...presets].sort((left, right) => left.name.localeCompare(right.name));
}

export function saveNamedPreset<T>(
  presets: Array<NamedPreset<T>>,
  name: string,
  mappings: T[],
  overwrite: boolean,
): { presets: Array<NamedPreset<T>>; message: string } | { error: string } {
  const preset_name = name.trim();
  if (!preset_name) {
    return { error: '请先填写存档名称' };
  }
  if (mappings.length === 0) {
    return { error: '当前没有可保存的完整映射' };
  }
  const next = presets.map((item) => ({
    name: item.name,
    mappings: [...item.mappings],
  }));
  const existing = next.findIndex((item) => item.name === preset_name);
  if (existing >= 0 && !overwrite) {
    return { error: `存档「${preset_name}」已存在` };
  }
  const stored = { name: preset_name, mappings: [...mappings] };
  if (existing >= 0) {
    next[existing] = stored;
    return { presets: next, message: `已更新存档：${preset_name}` };
  }
  next.push(stored);
  return { presets: next, message: `已保存存档：${preset_name}` };
}

export function loadNamedPreset<T>(
  presets: Array<NamedPreset<T>>,
  name: string,
): { mappings: T[] } | { error: string } {
  const preset_name = name.trim();
  if (!preset_name) {
    return { error: '请先选择存档' };
  }
  const preset = presets.find((item) => item.name === preset_name);
  if (!preset) {
    return { error: `未找到存档：${preset_name}` };
  }
  return { mappings: [...preset.mappings] };
}

export function deleteNamedPreset<T>(
  presets: Array<NamedPreset<T>>,
  name: string,
): { presets: Array<NamedPreset<T>>; message: string } | { error: string } {
  const preset_name = name.trim();
  if (!preset_name) {
    return { error: '请先选择存档' };
  }
  const next = presets.filter((item) => item.name !== preset_name);
  if (next.length === presets.length) {
    return { error: `未找到存档：${preset_name}` };
  }
  return { presets: next, message: `已删除存档：${preset_name}` };
}
export function removePresetBindings(
  bindings: Record<string, string>,
  preset_name: string,
): Record<string, string> {
  return Object.fromEntries(Object.entries(bindings).filter(([, name]) => name !== preset_name));
}

export function resolveAutoAppliedMappings(settings: ExtensionSettings, target_key: string) {
  const engine = settings.ttsEngine;
  const bindings = settings.cardPresetBindings[engine];
  if (!Object.hasOwn(bindings, target_key)) return null;
  const presetName = bindings[target_key];
  const [mappings, presets] = MAPPING_FIELDS[engine];
  const preset = settings[presets].find((item) => item.name === presetName);
  if (!preset || JSON.stringify(settings[mappings]) === JSON.stringify(preset.mappings))
    return null;
  return {
    settings: { ...settings, [mappings]: preset.mappings.map((row) => ({ ...row })) },
    presetName,
  };
}

const PRESET_FORMAT = 'tavern-multi-tts-presets';
const PRESET_VERSION = 1;
export const MAX_PRESET_IMPORT_BYTES = 2 * 1024 * 1024;

export function exportPresetConfig(settings: ExtensionSettings, now = new Date()) {
  const engines = Object.fromEntries(
    MAPPING_ENGINES.map((engine) => {
      const [mappings, presets] = MAPPING_FIELDS[engine];
      // 只投影并解析映射字段。即使运行时对象夹带未知字段也不会原样导出。
      const scoped = parseExtensionSettings({
        [mappings]: settings[mappings],
        [presets]: settings[presets],
      });
      return [
        engine,
        {
          mappings: scoped[mappings],
          presets: scoped[presets],
          bindings: parsePresetBindings(settings.cardPresetBindings[engine]),
        },
      ];
    }),
  );
  return { format: PRESET_FORMAT, version: PRESET_VERSION, exportedAt: now.toISOString(), engines };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

type Mapping = ExtensionSettings[(typeof MAPPING_FIELDS)[keyof typeof MAPPING_FIELDS][0]][number];

function completeMapping(row: Mapping) {
  return Object.values(row).every((value) => Boolean(value));
}

type ImportCounts = { engines: number; mappings: number; presets: number; bindings: number };
type ImportResult = { settings: ExtensionSettings; counts: ImportCounts } | { error: string };

export function mergePresetConfig(current: ExtensionSettings, text: string): ImportResult {
  if (new TextEncoder().encode(text).byteLength > MAX_PRESET_IMPORT_BYTES) {
    return { error: '方案文件超过 2 MB，请拆分后重试' } as const;
  }
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { error: '无法导入：文件不是有效的 JSON' } as const;
  }
  if (!isRecord(data) || data.format !== PRESET_FORMAT || !isRecord(data.engines)) {
    return { error: '无法导入：不是 Multi-TTS 方案配置' } as const;
  }
  if (data.version !== PRESET_VERSION) {
    return { error: '无法导入：不支持此方案配置版本' } as const;
  }
  const settings = { ...current, cardPresetBindings: { ...current.cardPresetBindings } };
  const counts = { engines: 0, mappings: 0, presets: 0, bindings: 0 };
  for (const engine of MAPPING_ENGINES) {
    if (!Object.hasOwn(data.engines, engine)) continue;
    const entry = data.engines[engine];
    if (
      !isRecord(entry) ||
      ('mappings' in entry && !Array.isArray(entry.mappings)) ||
      ('presets' in entry && !Array.isArray(entry.presets)) ||
      ('bindings' in entry && !isRecord(entry.bindings))
    ) {
      return { error: `无法导入：${engine} 的映射、方案或绑定结构无效` } as const;
    }
    const [mapping_key, preset_key] = MAPPING_FIELDS[engine];
    const parsed = parseExtensionSettings({
      [mapping_key]: entry.mappings,
      [preset_key]: entry.presets,
    });
    const mappings = parsed[mapping_key].filter(completeMapping);
    const presets = new Map(
      parsed[preset_key]
        .map(
          (preset) =>
            [
              preset.name,
              { name: preset.name, mappings: preset.mappings.filter(completeMapping) },
            ] as const,
        )
        .filter(([, preset]) => preset.mappings.length),
    );
    const merged_presets = new Map<string, NamedPreset<Mapping>>(
      current[preset_key].map((preset) => [preset.name, preset]),
    );
    for (const [name, preset] of presets) merged_presets.set(name, preset);

    const bindings = parsePresetBindings(entry.bindings);
    const merged_bindings = { ...current.cardPresetBindings[engine], ...bindings };
    for (const [key, name] of Object.entries(merged_bindings)) {
      if (!merged_presets.has(name)) delete merged_bindings[key];
    }
    const count_bindings = Object.keys(bindings).filter((key) =>
      Object.hasOwn(merged_bindings, key),
    ).length;
    if (mappings.length || presets.size || count_bindings) counts.engines++;
    counts.mappings += mappings.length;
    counts.presets += presets.size;
    counts.bindings += count_bindings;
    Object.assign(settings, {
      [mapping_key]: mappings.length ? mappings : current[mapping_key],
      [preset_key]: Array.from(merged_presets.values()),
    });
    settings.cardPresetBindings[engine] = merged_bindings;
  }
  return counts.engines
    ? { settings, counts }
    : ({ error: '无法导入：文件没有有效的映射、方案或绑定' } as const);
}
