import { describe, expect, it } from 'vitest';
import {
  DEFAULT_EXTENSION_SETTINGS,
  DEFAULT_FISH_AUDIO_INJECT_TEMPLATE,
  DEFAULT_INJECT_TEMPLATE,
  EXTENSION_SETTINGS_SCHEMA_VERSION,
  parseExtensionSettings,
} from './extension-settings';

describe('parseExtensionSettings', () => {
  it('adds empty binding tables to version 3 without changing mappings or presets', () => {
    const mappings = [{ characterName: '甲', minimaxVoiceId: 'voice' }];
    const presets = [{ name: '旧方案', mappings }];
    const parsed = parseExtensionSettings({
      schemaVersion: 3,
      characterMappings: mappings,
      characterMappingPresets: presets,
    });
    expect(parsed.schemaVersion).toBe(4);
    expect(parsed.cardPresetBindings).toEqual({
      minimax: {},
      local_gsvi: {},
      index_tts: {},
      fish_audio: {},
    });
    expect(parsed.characterMappings).toEqual(mappings);
    expect(parsed.characterMappingPresets).toEqual(presets);
  });

  it('keeps only known engine and properly typed, non-empty target/preset pairs', () => {
    const parsed = parseExtensionSettings({
      cardPresetBindings: {
        minimax: {
          ' char:a.png ': ' 方案 ',
          'group:9': '群',
          'char_name:备用': '备用',
          'char:': '坏',
          ' ': '坏',
          'char:b.png': '',
          'char:c.png': 1,
        },
        index_tts: ['not an object'],
        local_gsvi: null,
        fish_audio: { 'group:9': 'Fish' },
        future_engine: { 'group:9': '未知' },
      },
    });
    expect(parsed.cardPresetBindings).toEqual({
      minimax: { 'char:a.png': '方案', 'group:9': '群', 'char_name:备用': '备用' },
      local_gsvi: {},
      index_tts: {},
      fish_audio: { 'group:9': 'Fish' },
    });
  });

  it('returns defaults for missing or invalid input', () => {
    expect(parseExtensionSettings(undefined)).toEqual(DEFAULT_EXTENSION_SETTINGS);
    expect(parseExtensionSettings(null)).toEqual(DEFAULT_EXTENSION_SETTINGS);
    expect(parseExtensionSettings('nope')).toEqual(DEFAULT_EXTENSION_SETTINGS);
    expect(parseExtensionSettings([])).toEqual(DEFAULT_EXTENSION_SETTINGS);
  });

  it('migrates a Step 1 payload and keeps enabled', () => {
    const parsed = parseExtensionSettings({
      schemaVersion: 1,
      enabled: false,
      extra: { nested: true },
    });
    expect(parsed.schemaVersion).toBe(EXTENSION_SETTINGS_SCHEMA_VERSION);
    expect(parsed.enabled).toBe(false);
    expect(parsed.ttsEngine).toBe('minimax');
    expect(parsed.injectEnabled).toBe(true);
  });

  it('keeps known engine fields and ignores unknown keys', () => {
    const parsed = parseExtensionSettings({
      enabled: true,
      ttsEngine: 'local_gsvi',
      apiKey: 'secret',
      groupId: 'g1',
      unknownField: true,
      speed: 9,
      injectDepth: -3,
    });
    expect(parsed.ttsEngine).toBe('local_gsvi');
    expect(parsed.apiKey).toBe('secret');
    expect(parsed.groupId).toBe('g1');
    expect(parsed.speed).toBe(2);
    expect(parsed.injectDepth).toBe(0);
    expect(parsed).not.toHaveProperty('unknownField');
  });

  it('keeps IndexTTS settings independent and rejects illegal languages', () => {
    const parsed = parseExtensionSettings({
      ttsEngine: 'index_tts',
      indexTtsBaseUrl: 'http://127.0.0.1:7860/',
      indexTtsVoiceId: 'mori',
      indexTtsLanguage: 'jp',
      characterMappings: [{ characterName: '爱丽丝', minimaxVoiceId: 'mm-voice' }],
      gsviCharacterMappings: [
        {
          characterName: '爱丽丝',
          gsviVoiceId: 'mori|v2Pro',
          gsviLanguage: 'ja',
          gsviEmotion: 'neutral',
        },
      ],
      indexTtsCharacterMappings: [
        { characterName: '爱丽丝', indexTtsVoiceId: 'mori', indexTtsLanguage: 'JA' },
        { characterName: '鲍勃', indexTtsVoiceId: 'sen', indexTtsLanguage: 'nope' },
      ],
      indexTtsCharacterMappingPresets: [
        {
          name: '卡1',
          mappings: [{ characterName: '森', indexTtsVoiceId: 'sen', indexTtsLanguage: 'ZH' }],
        },
      ],
    });
    expect(parsed.ttsEngine).toBe('index_tts');
    expect(parsed.indexTtsBaseUrl).toBe('http://127.0.0.1:7860/');
    expect(parsed.indexTtsVoiceId).toBe('mori');
    expect(parsed.indexTtsLanguage).toBe('ZH');
    expect(parsed.indexTtsDurationFactor).toBe(1);
    expect(parsed.indexTtsEmoWeight).toBe(0.8);
    expect(
      parseExtensionSettings({ indexTtsDurationFactor: 9, indexTtsEmoWeight: -1 })
        .indexTtsDurationFactor,
    ).toBe(2);
    expect(
      parseExtensionSettings({ indexTtsDurationFactor: 9, indexTtsEmoWeight: -1 })
        .indexTtsEmoWeight,
    ).toBe(0);
    expect(parsed.characterMappings).toEqual([
      { characterName: '爱丽丝', minimaxVoiceId: 'mm-voice' },
    ]);
    expect(parsed.gsviCharacterMappings[0]?.gsviVoiceId).toBe('mori|v2Pro');
    expect(parsed.indexTtsCharacterMappings).toEqual([
      { characterName: '爱丽丝', indexTtsVoiceId: 'mori', indexTtsLanguage: 'JA' },
      { characterName: '鲍勃', indexTtsVoiceId: 'sen', indexTtsLanguage: 'ZH' },
    ]);
    expect(parsed.indexTtsCharacterMappingPresets).toEqual([
      {
        name: '卡1',
        mappings: [{ characterName: '森', indexTtsVoiceId: 'sen', indexTtsLanguage: 'ZH' }],
      },
    ]);
  });

  it('replaces the previous default inject template and keeps custom text', () => {
    const legacy = [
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
    ].join('\n');
    const previous_default = [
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
    ].join('\n');
    const previous_index = [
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
    ].join('\n');
    const previous_fish = [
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
    ].join('\n');
    expect(parseExtensionSettings({ injectTemplate: legacy }).injectTemplate).toBe(
      DEFAULT_INJECT_TEMPLATE,
    );
    expect(parseExtensionSettings({ injectTemplate: previous_default }).injectTemplate).toBe(
      DEFAULT_INJECT_TEMPLATE,
    );
    expect(
      parseExtensionSettings({ indexTtsInjectTemplate: previous_index }).indexTtsInjectTemplate,
    ).toBe(DEFAULT_EXTENSION_SETTINGS.indexTtsInjectTemplate);
    expect(
      parseExtensionSettings({ fishAudioInjectTemplate: previous_fish }).fishAudioInjectTemplate,
    ).toBe(DEFAULT_FISH_AUDIO_INJECT_TEMPLATE);
    expect(parseExtensionSettings({ injectTemplate: '自定义模板' }).injectTemplate).toBe(
      '自定义模板',
    );
    expect(
      parseExtensionSettings({ fishAudioInjectTemplate: 'Fish 自定义' }).fishAudioInjectTemplate,
    ).toBe('Fish 自定义');
    const missing_index = parseExtensionSettings({ injectTemplate: '自定义模板' });
    expect(missing_index.indexTtsInjectTemplate).toBe(
      DEFAULT_EXTENSION_SETTINGS.indexTtsInjectTemplate,
    );
    expect(
      parseExtensionSettings({ indexTtsInjectTemplate: 'Index 自定义' }).indexTtsInjectTemplate,
    ).toBe('Index 自定义');
    expect(parseExtensionSettings({ indexTtsInjectTemplate: 'Index 自定义' }).injectTemplate).toBe(
      DEFAULT_INJECT_TEMPLATE,
    );
  });

  it.each([
    ['s2.1-pro-free', 's3-pro-free'],
    ['s2.1-pro', 's3-pro'],
    ['s3-pro-free', 's3-pro-free'],
    ['s3-pro', 's3-pro'],
    ['drama-3', 'drama-3'],
    ['unknown', 's3-pro-free'],
    [['s3-pro'], 's3-pro-free'],
  ])('migrates Fish Audio model %j to %s', (fishAudioModel, expected) => {
    expect(DEFAULT_EXTENSION_SETTINGS.fishAudioModel).toBe('s3-pro-free');
    expect(parseExtensionSettings({ fishAudioModel }).fishAudioModel).toBe(expected);
  });

  it('parses Fish Audio settings independently with OpenAPI speed validation', () => {
    const parsed = parseExtensionSettings({
      ttsEngine: 'fish_audio',
      fishAudioApiKey: 'fish-secret',
      fishAudioModel: 's2.1-pro',
      fishAudioReferenceId: 'public-model',
      fishAudioSpeed: 3,
      fishAudioVolume: -18,
      fishAudioCharacterMappings: [
        { characterName: '爱丽丝', fishAudioReferenceId: 'mapped-model' },
      ],
      fishAudioCharacterMappingPresets: [
        {
          name: 'Fish 角色组',
          mappings: [{ characterName: '爱丽丝', fishAudioReferenceId: 'mapped-model' }],
        },
      ],
    });
    expect(parsed.schemaVersion).toBe(EXTENSION_SETTINGS_SCHEMA_VERSION);
    expect(parsed.fishAudioModel).toBe('s3-pro');
    expect(parsed.fishAudioApiKey).toBe('fish-secret');
    expect(parsed.fishAudioReferenceId).toBe('public-model');
    expect(parsed.fishAudioSpeed).toBe(2);
    expect(parsed.fishAudioVolume).toBe(-18);
    expect(parsed.fishAudioCharacterMappings).toEqual([
      { characterName: '爱丽丝', fishAudioReferenceId: 'mapped-model' },
    ]);
    expect(parsed.fishAudioCharacterMappingPresets).toEqual([
      { name: 'Fish 角色组', mappings: parsed.fishAudioCharacterMappings },
    ]);
    expect(parsed.fishAudioInjectTemplate).toBe(DEFAULT_FISH_AUDIO_INJECT_TEMPLATE);
    expect(parseExtensionSettings({ fishAudioModel: 's1' }).fishAudioModel).toBe(
      DEFAULT_EXTENSION_SETTINGS.fishAudioModel,
    );
  });
});
