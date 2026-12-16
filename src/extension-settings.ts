import {
  FISH_AUDIO_MODELS,
  INDEX_TTS_LANGUAGES,
  type FishAudioModel,
  type IndexTtsLanguage,
  type MinimaxRegion,
  type TtsEngineId,
} from './engines/contract';

export const EXTENSION_SETTINGS_SCHEMA_VERSION = 4 as const;

export const TTS_MODELS = [
  'speech-02-hd',
  'speech-02-turbo',
  'speech-2.8-hd',
  'speech-2.8-turbo',
  'speech-2.6-hd',
  'speech-2.6-turbo',
] as const;

export type TtsModel = (typeof TTS_MODELS)[number];
export type PrefetchMode = 'manual' | 'auto_all' | 'auto_first_n';
export type InjectRole = 'system' | 'user' | 'assistant';
export type TestLanguage = 'ja' | 'zh' | 'en';

export type CharacterVoiceMapping = {
  characterName: string;
  minimaxVoiceId: string;
};

export type CharacterMappingPreset = {
  name: string;
  mappings: CharacterVoiceMapping[];
};

export type GsviCharacterVoiceMapping = {
  characterName: string;
  gsviVoiceId: string;
  gsviLanguage: string;
  gsviEmotion: string;
};

export type GsviCharacterMappingPreset = {
  name: string;
  mappings: GsviCharacterVoiceMapping[];
};

export type IndexTtsCharacterVoiceMapping = {
  characterName: string;
  indexTtsVoiceId: string;
  indexTtsLanguage: IndexTtsLanguage;
};

export type IndexTtsCharacterMappingPreset = {
  name: string;
  mappings: IndexTtsCharacterVoiceMapping[];
};

export type FishAudioCharacterMapping = {
  characterName: string;
  fishAudioReferenceId: string;
};

export type FishAudioCharacterMappingPreset = {
  name: string;
  mappings: FishAudioCharacterMapping[];
};

export const DEFAULT_INJECT_TEMPLATE = [
  '<VOICE_RULE>',
  '仅对映射名单内角色（${mapped_characters}）的直接台词添加 <say char="角色名">...</say> 标签。',
  'char 必须与名单中的角色名完全一致，禁止用别名、称呼或 <user>。',
  '不要给旁白、动作描写、心理活动、双语翻译加 <say>；禁止空标签或嵌套标签。',
  '可在台词内自然穿插以下英文圆括号语气词（克制使用，禁止使用表外括号词）：',
  '(laughs), (chuckle), (coughs), (clear-throat), (groans), (breath), (pant), (inhale), (exhale), (gasps), (sniffs), (sighs), (snorts), (burps), (lip-smacking), (humming), (hissing), (emm), (sneezes)',
  '示例：<say char="角色名">(laughs)你好呀！</say>',
  '</VOICE_RULE>',
].join('\n');

export const DEFAULT_INDEX_TTS_INJECT_TEMPLATE = [
  '<VOICE_RULE>',
  '总则：',
  '仅对映射名单内角色（${mapped_characters}）的直接台词添加 <say char="角色名">...</say> 标签。',
  'char 必须与名单中的角色名完全一致，禁止用别名、称呼或 <user>。',
  '不要给旁白、动作描写、心理活动、双语翻译加 <say>；禁止空标签、嵌套标签和括号语气词（如 (laughs)、(sighs)）。',
  '',
  '情绪规则：',
  '仅当台词有明显情绪变化时加 emo="名称:数值"；日常、闲聊、平静叙述省略 emo，不要补“平静”。',
  '合法名称仅限：喜、怒、哀、惧、厌恶、低落、惊喜、平静。',
  '每句独立判断，不沿用上一句；优先 1 项，复合情绪最多 3 项，半角逗号分隔（char 与 emo 顺序不限）。',
  '数值范围 (0, 1.0]，尽量克制：轻微 0.10–0.35，明显 0.35–0.60，仅重大爆发用 0.80 以上。',
  '禁止：八位数组、英文情绪名、零值、重复名称或无意义堆叠。',
  '示例：',
  '<say char="角色名">今天要去哪里？</say>',
  '<say char="角色名" emo="怒:0.35">别骗我。</say>',
  '<say char="角色名" emo="哀:0.30,低落:0.15">我不想再等了。</say>',
  '</VOICE_RULE>',
].join('\n');

export const DEFAULT_FISH_AUDIO_INJECT_TEMPLATE = [
  '<VOICE_RULE>',
  '仅对映射名单内角色（${mapped_characters}）的直接台词添加 <say char="角色名">...</say> 标签。',
  'char 必须与名单中的角色名完全一致，禁止用别名、称呼或 <user>。',
  '不要给旁白、动作描写、心理活动、双语翻译加 <say>；禁止空标签或嵌套标签。',
  '',
  '语气提示（英文方括号）：',
  '日常、平静闲聊不加标签；仅在有明确情绪、语气或发声表现时，在对应发声位置加简短英文方括号提示（1–4 个英文词，如 [sigh]、[whispers softly]）。',
  '每句通常 0–1 项，最多 2 项；禁止冗长句子、中文括号、圆括号语气词及尖括号标签（如 <whisper>、<emphasis>）。',
  '常用示例词/短语：[laugh]、[chuckle]、[sigh]、[gasp]、[pause]、[inhale]、[whisper]、[whispers softly]、[teasing]、[choked up]、[voice drops, cold]、[through gritted teeth]',
  '示例：',
  '<say char="角色名">今天要去哪里？</say>',
  '<say char="角色名">[chuckle]你居然真的来了。</say>',
  '<say char="角色名">[whispers softly]小声一点，别让他们听见。</say>',
  '<say char="角色名">[voice drops, cold]我只问最后一遍。[pause]你到底是谁？</say>',
  '</VOICE_RULE>',
].join('\n');

const LEGACY_INJECT_TEMPLATES: readonly string[] = [
  [
    '<VOICE_RULE>',
    '请仅对角色：${mapped_characters} 的“直接台词”添加 <say char=“角色名”>...</say> 标签。',
    '角色映射名单：${mapped_characters}',
    '若说话者在映射名单中，char 必须与映射角色名完全一致。',
    '若说话者不在映射名单中，也必须填写真实说话角色名，char 不可省略。',
    ' <say char=“角色名”>不要填<user>。',
    '不要给旁白、动作描写、心理活动添、双语的中文翻译内容加 <say> 标签。',
    '可在 <say> </say> 之间自然加入语气词标签，但不要滥用。',
    '仅可使用以下语气词标签：',
    '(laughs), (chuckle), (coughs), (clear-throat), (groans), (breath), (pant), (inhale), (exhale), (gasps), (sniffs), (sighs), (snorts), (burps), (lip-smacking), (humming), (hissing), (emm), (sneezes)',
    '除上述外，禁止输出其它括号语气词（如 (softly)、(gently)）。',
    '不要输出空的 <say></say>，不要嵌套 <say> 标签。',
    '示例:',
    ' <say char=“角色名”>“(laughs)你好呀！” </say>',
    '</VOICE_RULE>',
  ].join('\n'),
  [
    '<VOICE_RULE>',
    '请仅对角色：${mapped_characters} 的“直接台词”添加 <say char="角色名">...</say> 标签。',
    '角色映射名单：${mapped_characters}',
    'char 必须与映射角色名完全一致，不要使用其他称呼。',
    '<say char="角色名">禁止填<user>。',
    '不要给旁白、动作描写、心理活动、双语的中文翻译内容加 <say> 标签。',
    '可在 <say> </say> 之间自然加入语气词标签，但不要滥用。',
    '仅可使用以下语气词标签：',
    '(laughs), (chuckle), (coughs), (clear-throat), (groans), (breath), (pant), (inhale), (exhale), (gasps), (sniffs), (sighs), (snorts), (burps), (lip-smacking), (humming), (hissing), (emm), (sneezes)',
    '除上述外，禁止输出其它括号语气词（如 (softly)、(gently)）。',
    '不要输出空的 <say></say>，不要嵌套 <say> 标签。',
    '示例:',
    ' <say char=“角色名”>“(laughs)你好呀！” </say>',
    '</VOICE_RULE>',
  ].join('\n'),
];

const LEGACY_INDEX_TTS_INJECT_TEMPLATES: readonly string[] = [
  [
    '<VOICE_RULE>',
    '总则：',
    '请仅对角色：${mapped_characters} 的“直接台词”添加 <say char="角色名">...</say> 标签。',
    '角色映射名单：${mapped_characters}',
    'char 必须与映射角色名完全一致，不要使用其他称呼。',
    '<say char="角色名">禁止填<user>。',
    '不要给旁白、动作描写、心理活动、双语的中文翻译内容加 <say> 标签。',
    '不要输出空的 <say></say>，不要嵌套 <say> 标签。',
    '禁止括号语气词（如 (laughs)、(sighs)、(softly)）。',
    '',
    '情绪规则：',
    '当对话内容有明显情绪变化时应为角色添加情绪向量 emo="名称:数值"。',
    '合法情绪向量仅限：喜、怒、哀、惧、厌恶、低落、惊喜、平静。',
    '每句独立判断；不要沿用上一句，也不要给日常句补“平静”',
    '日常、闲聊、平静叙述省略 emo，只写：<say char="角色名">台词</say>',
    '允许使用1 至 3 项不同情绪；优先用一项，确有复合情绪时最多三项。多项用半角逗号分隔。char 与 emo 属性顺序不限。',
    '每个数值必须是大于 0、不超过 1.0 的有限数字。轻微 0.10–0.35，明显 0.35–0.60，0.80 以上只用于重大爆发，数值使用尽量克制不要滥用。',
    '禁止：八位数组、英文情绪名、零值占位、重复名称、无意义堆叠。',
    '示例:',
    '<say char="角色名">今天要去哪里？</say>',
    '<say char="角色名" emo="怒:0.35">别骗我。</say>',
    '<say char="角色名" emo="哀:0.30,低落:0.15">我不想再等了。</say>',
    '</VOICE_RULE>',
  ].join('\n'),
];

const LEGACY_FISH_AUDIO_INJECT_TEMPLATES: readonly string[] = [
  [
    '<VOICE_RULE>',
    '请仅对角色：${mapped_characters} 的直接台词添加 <say char="角色名">...</say> 标签。',
    '角色映射名单：${mapped_characters}',
    'char 必须与映射角色名完全一致，不要使用其他称呼。',
    '<say char="角色名">禁止填<user>。',
    '不要给旁白、动作描写、心理活动、双语的中文翻译内容加 <say> 标签。',
    '不要输出空的 <say></say>，不要嵌套 <say> 标签。',
    '',
    '支持方括号标签进行自然语言情绪语气提示，如[happy]。',
    '日常、平静、普通闲聊不要添加提示标签。',
    '只有出现明确语气、情绪或声音表现需求时，才在台词中使用英文方括号提示。',
    '每句通常不超过 1 项，确有必要最多 2 项。',
    '标签必须短小、自然、符合上下文，不要堆叠或使用互相冲突的标签。',
    '标签应放在它实际影响的发声位置附近。',
    '',
    '可用写法示例：',
    '<say char="角色名">今天要去哪里？</say>',
    '<say char="角色名">[laughing]你居然真的来了。</say>',
    '<say char="角色名">我只是有点累。[sigh]</say>',
    '<say char="角色名">[whispers softly]小声一点，别让他们听见。</say>',
    '<say char="角色名">[inhale]好，我准备好了。</say>',
    '',
    '常见提示包括：',
    '[laugh]、[laughing]、[chuckle]、[sigh]、[gasp]、',
    '[pause]、[inhale]、[exhale]、[whisper]、',
    '[angry]、[excited]、[sad]、[surprised]',
    '',
    '方括号内容属于自然语言描述，并非固定标签表；但禁止输出冗长句子、中文括号提示、圆括号语气词。',
    '</VOICE_RULE>',
  ].join('\n'),
];

export const MAPPING_FIELDS = {
  minimax: ['characterMappings', 'characterMappingPresets'],
  local_gsvi: ['gsviCharacterMappings', 'gsviCharacterMappingPresets'],
  index_tts: ['indexTtsCharacterMappings', 'indexTtsCharacterMappingPresets'],
  fish_audio: ['fishAudioCharacterMappings', 'fishAudioCharacterMappingPresets'],
} as const satisfies Record<TtsEngineId, readonly [string, string]>;

export const MAPPING_ENGINES = Object.keys(MAPPING_FIELDS) as TtsEngineId[];

export type ExtensionSettings = {
  schemaVersion: typeof EXTENSION_SETTINGS_SCHEMA_VERSION;
  cardPresetBindings: Record<TtsEngineId, Record<string, string>>;
  enabled: boolean;
  ttsEngine: TtsEngineId;
  apiKey: string;
  groupId: string;
  voiceId: string;
  voiceCatalogSelectedId: string;
  minimaxRegion: MinimaxRegion;
  testLanguage: TestLanguage;
  model: TtsModel;
  speed: number;
  vol: number;
  requestTimeoutMs: number;
  maxConcurrency: number;
  prefetchMode: PrefetchMode;
  prefetchFirstCount: number;
  localGsviBaseUrl: string;
  localGsviAuthToken: string;
  localGsviModel: string;
  localGsviFormat: 'mp3' | 'wav';
  localGsviUseReferenceAudio: boolean;
  localGsviCharacter: string;
  localGsviLanguage: string;
  localGsviEmotion: string;
  localGsviReferenceText: string;
  localGsviTopK: number;
  localGsviTopP: number;
  localGsviTemperature: number;
  localGsviTextLang: string;
  localGsviTextSplitMethod: string;
  localGsviBatchSize: number;
  characterMappings: CharacterVoiceMapping[];
  characterMappingPresets: CharacterMappingPreset[];
  gsviCharacterMappings: GsviCharacterVoiceMapping[];
  gsviCharacterMappingPresets: GsviCharacterMappingPreset[];
  indexTtsBaseUrl: string;
  indexTtsVoiceId: string;
  indexTtsLanguage: IndexTtsLanguage;
  indexTtsCharacterMappings: IndexTtsCharacterVoiceMapping[];
  indexTtsCharacterMappingPresets: IndexTtsCharacterMappingPreset[];
  indexTtsDurationFactor: number;
  indexTtsEmoWeight: number;
  fishAudioApiKey: string;
  fishAudioModel: FishAudioModel;
  fishAudioReferenceId: string;
  fishAudioSpeed: number;
  fishAudioVolume: number;
  fishAudioCharacterMappings: FishAudioCharacterMapping[];
  fishAudioCharacterMappingPresets: FishAudioCharacterMappingPreset[];
  injectEnabled: boolean;
  injectDepth: number;
  injectRole: InjectRole;
  injectTemplate: string;
  indexTtsInjectTemplate: string;
  fishAudioInjectTemplate: string;
};

export const DEFAULT_EXTENSION_SETTINGS: ExtensionSettings = {
  schemaVersion: EXTENSION_SETTINGS_SCHEMA_VERSION,
  cardPresetBindings: { minimax: {}, local_gsvi: {}, index_tts: {}, fish_audio: {} },
  enabled: true,
  ttsEngine: 'minimax',
  apiKey: '',
  groupId: '',
  voiceId: '',
  voiceCatalogSelectedId: '',
  minimaxRegion: 'international',
  testLanguage: 'ja',
  model: 'speech-2.8-hd',
  speed: 1,
  vol: 1,
  requestTimeoutMs: 15000,
  maxConcurrency: 3,
  prefetchMode: 'auto_all',
  prefetchFirstCount: 2,
  localGsviBaseUrl: '',
  localGsviAuthToken: '',
  localGsviModel: '',
  localGsviFormat: 'mp3',
  localGsviUseReferenceAudio: false,
  localGsviCharacter: '',
  localGsviLanguage: 'ja',
  localGsviEmotion: '',
  localGsviReferenceText: '',
  localGsviTopK: 20,
  localGsviTopP: 0.7,
  localGsviTemperature: 0.7,
  localGsviTextLang: '多语种混合',
  localGsviTextSplitMethod: '按标点符号切',
  localGsviBatchSize: 1,
  characterMappings: [],
  characterMappingPresets: [],
  gsviCharacterMappings: [],
  gsviCharacterMappingPresets: [],
  indexTtsBaseUrl: 'http://127.0.0.1:7860',
  indexTtsVoiceId: '',
  indexTtsLanguage: 'ZH',
  indexTtsCharacterMappings: [],
  indexTtsCharacterMappingPresets: [],
  indexTtsDurationFactor: 1,
  indexTtsEmoWeight: 0.8,
  fishAudioApiKey: '',
  fishAudioModel: 's3-pro-free',
  fishAudioReferenceId: '',
  fishAudioSpeed: 1,
  fishAudioVolume: 0,
  fishAudioCharacterMappings: [],
  fishAudioCharacterMappingPresets: [],
  injectEnabled: true,
  injectDepth: 1,
  injectRole: 'system',
  injectTemplate: DEFAULT_INJECT_TEMPLATE,
  indexTtsInjectTemplate: DEFAULT_INDEX_TTS_INJECT_TEMPLATE,
  fishAudioInjectTemplate: DEFAULT_FISH_AUDIO_INJECT_TEMPLATE,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback;
}

function resolveTemplate(
  value: unknown,
  fallback: string,
  legacy_templates: readonly string[],
): string {
  const text = asString(value, fallback) || fallback;
  if (legacy_templates.includes(text)) {
    return fallback;
  }
  return text;
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function clampNumber(value: unknown, min: number, max: number, fallback: number, integer = false) {
  const numeric = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(numeric)) {
    return fallback;
  }
  const next = integer ? Math.round(numeric) : numeric;
  return Math.min(max, Math.max(min, next));
}

function asEngine(value: unknown): TtsEngineId {
  if (
    value === 'minimax' ||
    value === 'local_gsvi' ||
    value === 'index_tts' ||
    value === 'fish_audio'
  ) {
    return value;
  }
  return 'minimax';
}

function asIndexTtsLanguage(value: unknown): IndexTtsLanguage {
  return (
    INDEX_TTS_LANGUAGES.find((language) => language === value) ??
    DEFAULT_EXTENSION_SETTINGS.indexTtsLanguage
  );
}

function asFishAudioModel(value: unknown): FishAudioModel {
  if (value === 's2.1-pro-free') return 's3-pro-free';
  if (value === 's2.1-pro') return 's3-pro';
  return (
    FISH_AUDIO_MODELS.find((model) => model === value) ?? DEFAULT_EXTENSION_SETTINGS.fishAudioModel
  );
}

function asRegion(value: unknown): MinimaxRegion {
  return value === 'beijing' ? 'beijing' : 'international';
}

function asModel(value: unknown): TtsModel {
  return (TTS_MODELS as readonly string[]).includes(String(value))
    ? (value as TtsModel)
    : DEFAULT_EXTENSION_SETTINGS.model;
}

function asPrefetchMode(value: unknown): PrefetchMode {
  if (value === 'manual' || value === 'auto_first_n' || value === 'auto_all') {
    return value;
  }
  return DEFAULT_EXTENSION_SETTINGS.prefetchMode;
}

function asInjectRole(value: unknown): InjectRole {
  if (value === 'user' || value === 'assistant' || value === 'system') {
    return value;
  }
  return DEFAULT_EXTENSION_SETTINGS.injectRole;
}

function asTestLanguage(value: unknown): TestLanguage {
  if (value === 'zh' || value === 'en' || value === 'ja') {
    return value;
  }
  return DEFAULT_EXTENSION_SETTINGS.testLanguage;
}

function asFormat(value: unknown): 'mp3' | 'wav' {
  return value === 'wav' ? 'wav' : 'mp3';
}

function parseCharacterMappings(value: unknown): CharacterVoiceMapping[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      characterName: asString(item.characterName, '').trim(),
      minimaxVoiceId: asString(item.minimaxVoiceId, '').trim(),
    }))
    .filter((item) => item.characterName || item.minimaxVoiceId);
}

function parseCharacterPresets(value: unknown): CharacterMappingPreset[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      name: asString(item.name, '').trim(),
      mappings: parseCharacterMappings(item.mappings),
    }))
    .filter((item) => item.name);
}

function parseGsviMappings(value: unknown): GsviCharacterVoiceMapping[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      characterName: asString(item.characterName, '').trim(),
      gsviVoiceId: asString(item.gsviVoiceId, '').trim(),
      gsviLanguage: asString(item.gsviLanguage, '').trim(),
      gsviEmotion: asString(item.gsviEmotion, '').trim(),
    }))
    .filter((item) => item.characterName || item.gsviVoiceId);
}

function parseGsviPresets(value: unknown): GsviCharacterMappingPreset[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      name: asString(item.name, '').trim(),
      mappings: parseGsviMappings(item.mappings),
    }))
    .filter((item) => item.name);
}

function parseIndexTtsMappings(value: unknown): IndexTtsCharacterVoiceMapping[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      characterName: asString(item.characterName, '').trim(),
      indexTtsVoiceId: asString(item.indexTtsVoiceId, '').trim(),
      indexTtsLanguage: asIndexTtsLanguage(item.indexTtsLanguage),
    }))
    .filter((item) => item.characterName || item.indexTtsVoiceId);
}

function parseIndexTtsPresets(value: unknown): IndexTtsCharacterMappingPreset[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      name: asString(item.name, '').trim(),
      mappings: parseIndexTtsMappings(item.mappings),
    }))
    .filter((item) => item.name);
}

function parseFishAudioMappings(value: unknown): FishAudioCharacterMapping[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      characterName: asString(item.characterName, '').trim(),
      fishAudioReferenceId: asString(item.fishAudioReferenceId, '').trim(),
    }))
    .filter((item) => item.characterName || item.fishAudioReferenceId);
}

function parseFishAudioPresets(value: unknown): FishAudioCharacterMappingPreset[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      name: asString(item.name, '').trim(),
      mappings: parseFishAudioMappings(item.mappings),
    }))
    .filter((item) => item.name);
}

function asFiniteNumber(value: unknown, fallback: number): number {
  const numeric = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

export function parsePresetBindings(value: unknown): Record<string, string> {
  const pairs: Array<[string, string]> = [];
  if (isRecord(value)) {
    for (const [raw_key, raw_name] of Object.entries(value)) {
      const key = raw_key.trim();
      const name = asString(raw_name, '').trim();
      if (name && /^(?:group|char|char_name):\S/.test(key)) pairs.push([key, name]);
    }
  }
  return Object.fromEntries(pairs);
}

export function parseExtensionSettings(raw: unknown): ExtensionSettings {
  const source = isRecord(raw) ? raw : {};
  const bindings = isRecord(source.cardPresetBindings) ? source.cardPresetBindings : {};
  return {
    schemaVersion: EXTENSION_SETTINGS_SCHEMA_VERSION,
    cardPresetBindings: {
      minimax: parsePresetBindings(bindings.minimax),
      local_gsvi: parsePresetBindings(bindings.local_gsvi),
      index_tts: parsePresetBindings(bindings.index_tts),
      fish_audio: parsePresetBindings(bindings.fish_audio),
    },
    enabled: asBoolean(source.enabled, DEFAULT_EXTENSION_SETTINGS.enabled),
    ttsEngine: asEngine(source.ttsEngine),
    apiKey: asString(source.apiKey, ''),
    groupId: asString(source.groupId, ''),
    voiceId: asString(source.voiceId, ''),
    voiceCatalogSelectedId: asString(source.voiceCatalogSelectedId, ''),
    minimaxRegion: asRegion(source.minimaxRegion),
    testLanguage: asTestLanguage(source.testLanguage),
    model: asModel(source.model),
    speed: clampNumber(source.speed, 0.5, 2, 1),
    vol: clampNumber(source.vol, 0, 10, 1),
    requestTimeoutMs: clampNumber(source.requestTimeoutMs, 1000, 30000, 15000, true),
    maxConcurrency: clampNumber(source.maxConcurrency, 1, 10, 3, true),
    prefetchMode: asPrefetchMode(source.prefetchMode),
    prefetchFirstCount: clampNumber(source.prefetchFirstCount, 1, 10, 2, true),
    localGsviBaseUrl: asString(source.localGsviBaseUrl, ''),
    localGsviAuthToken: asString(source.localGsviAuthToken, ''),
    localGsviModel: asString(source.localGsviModel, ''),
    localGsviFormat: asFormat(source.localGsviFormat),
    localGsviUseReferenceAudio: asBoolean(source.localGsviUseReferenceAudio, false),
    localGsviCharacter: asString(source.localGsviCharacter, ''),
    localGsviLanguage: asString(source.localGsviLanguage, 'ja'),
    localGsviEmotion: asString(source.localGsviEmotion, ''),
    localGsviReferenceText: asString(source.localGsviReferenceText, ''),
    localGsviTopK: clampNumber(source.localGsviTopK, 1, 200, 20, true),
    localGsviTopP: clampNumber(source.localGsviTopP, 0, 1, 0.7),
    localGsviTemperature: clampNumber(source.localGsviTemperature, 0, 2, 0.7),
    localGsviTextLang: asString(source.localGsviTextLang, '多语种混合'),
    localGsviTextSplitMethod: asString(source.localGsviTextSplitMethod, '按标点符号切'),
    localGsviBatchSize: clampNumber(source.localGsviBatchSize, 1, 8, 1, true),
    characterMappings: parseCharacterMappings(source.characterMappings),
    characterMappingPresets: parseCharacterPresets(source.characterMappingPresets),
    gsviCharacterMappings: parseGsviMappings(source.gsviCharacterMappings),
    gsviCharacterMappingPresets: parseGsviPresets(source.gsviCharacterMappingPresets),
    indexTtsBaseUrl: asString(source.indexTtsBaseUrl, DEFAULT_EXTENSION_SETTINGS.indexTtsBaseUrl),
    indexTtsVoiceId: asString(source.indexTtsVoiceId, ''),
    indexTtsLanguage: asIndexTtsLanguage(source.indexTtsLanguage),
    indexTtsCharacterMappings: parseIndexTtsMappings(source.indexTtsCharacterMappings),
    indexTtsCharacterMappingPresets: parseIndexTtsPresets(source.indexTtsCharacterMappingPresets),
    indexTtsDurationFactor: clampNumber(source.indexTtsDurationFactor, 0.5, 2, 1),
    indexTtsEmoWeight: clampNumber(source.indexTtsEmoWeight, 0, 1, 0.8),
    fishAudioApiKey: asString(source.fishAudioApiKey, ''),
    fishAudioModel: asFishAudioModel(source.fishAudioModel),
    fishAudioReferenceId: asString(source.fishAudioReferenceId, ''),
    fishAudioSpeed: clampNumber(source.fishAudioSpeed, 0.5, 2, 1),
    fishAudioVolume: asFiniteNumber(source.fishAudioVolume, 0),
    fishAudioCharacterMappings: parseFishAudioMappings(source.fishAudioCharacterMappings),
    fishAudioCharacterMappingPresets: parseFishAudioPresets(
      source.fishAudioCharacterMappingPresets,
    ),
    injectEnabled: asBoolean(source.injectEnabled, true),
    injectDepth: clampNumber(source.injectDepth, 0, 50, 1, true),
    injectRole: asInjectRole(source.injectRole),
    injectTemplate: resolveTemplate(
      source.injectTemplate,
      DEFAULT_INJECT_TEMPLATE,
      LEGACY_INJECT_TEMPLATES,
    ),
    indexTtsInjectTemplate: resolveTemplate(
      source.indexTtsInjectTemplate,
      DEFAULT_INDEX_TTS_INJECT_TEMPLATE,
      LEGACY_INDEX_TTS_INJECT_TEMPLATES,
    ),
    fishAudioInjectTemplate: resolveTemplate(
      source.fishAudioInjectTemplate,
      DEFAULT_FISH_AUDIO_INJECT_TEMPLATE,
      LEGACY_FISH_AUDIO_INJECT_TEMPLATES,
    ),
  };
}
