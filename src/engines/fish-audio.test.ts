import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FISH_AUDIO_API_ORIGIN,
  FISH_AUDIO_MODEL_ENDPOINT,
  FISH_AUDIO_SPEECH_ENDPOINT,
  buildFishAudioModelUrl,
  buildFishAudioSpeechPayload,
  createFishAudioAdapter,
  createTtsAdapter,
} from '../engines';
import type { FishAudioSynthesisRequest } from '../engines';

function sampleRequest(
  overrides: Partial<FishAudioSynthesisRequest> = {},
): FishAudioSynthesisRequest {
  return {
    engine: 'fish_audio',
    text: '需要生成的台词',
    apiKey: 'fish-secret',
    model: 's3-pro-free',
    referenceId: 'voice-model-1',
    speed: 1,
    volume: 0,
    timeoutMs: 80,
    ...overrides,
  };
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function mp3Response(bytes: Uint8Array = new Uint8Array([1, 2, 3])) {
  const body = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(body).set(bytes);
  return new Response(body, {
    status: 200,
    headers: { 'content-type': 'audio/mpeg; charset=binary' },
  });
}

describe('Fish Audio adapter', () => {
  afterEach(() => vi.restoreAllMocks());

  it('is independently created by the adapter factory', () => {
    expect(createTtsAdapter('fish_audio').id).toBe('fish_audio');
    expect(createFishAudioAdapter().id).toBe('fish_audio');
  });

  it('lists personal models directly for both catalog and health, never a plugin route', async () => {
    const url = 'https://api.fish.audio/model?self=true&page_size=100&page_number=1';
    expect(FISH_AUDIO_API_ORIGIN).toBe('https://api.fish.audio');
    expect(FISH_AUDIO_MODEL_ENDPOINT).toBe('https://api.fish.audio/model');
    expect(buildFishAudioModelUrl()).toBe(url);
    const fetch_impl = vi.fn<typeof fetch>(async () =>
      jsonResponse({
        items: [{ _id: 'usable' }, { _id: 'training', state: 'training' }],
      }),
    );
    const adapter = createFishAudioAdapter({ fetchImpl: fetch_impl });
    const request = sampleRequest({ apiKey: ' Bearer fish-secret ' });
    await expect(adapter.listVoices(request)).resolves.toMatchObject([{ id: 'usable' }]);
    await expect(adapter.checkHealth(request)).resolves.toEqual({
      ok: true,
      message: 'Fish Audio 服务在线，可用音色模型 1 个',
    });
    expect(fetch_impl).toHaveBeenCalledTimes(2);
    for (const [target, init] of fetch_impl.mock.calls) {
      expect(target).toBe(url);
      expect(init?.method).toBe('GET');
      expect(init?.headers).toEqual({
        Authorization: 'Bearer fish-secret',
        Accept: 'application/json',
      });
      expect(init?.body).toBeUndefined();
      expect(init?.credentials).toBeUndefined();
    }
  });

  it('keeps created models and accepts missing, null, or non-string type values', async () => {
    const listed = await createFishAudioAdapter({
      fetchImpl: async () =>
        jsonResponse({
          items: [
            { _id: 'tts-1', type: 'tts', state: 'trained', title: '森' },
            { _id: 'tts-created', type: 'tts', state: 'created', title: '快速音色' },
            { _id: 'missing-type', state: 'created', title: '缺省类型' },
            { _id: 'null-type', type: null, state: 'created', title: '空类型' },
            { _id: 'number-type', type: 1, state: 'created', title: '非字符串类型' },
            { _id: 'tts-2', type: 'tts', state: 'failed', title: '失败' },
            { _id: 'tts-5', type: 'tts', state: 'training', title: '训练中' },
            { _id: 'svc-1', type: 'svc', state: 'trained', title: '服务' },
            { _id: '', type: 'tts', state: 'trained', title: '缺少 ID' },
            { _id: 'dmca-1', type: 'tts', state: 'trained', dmca_taken_down: true },
            { _id: 'retiring-1', type: 'tts', state: 'trained', pvc_release_state: 'retiring' },
          ],
        }),
    }).listVoices(sampleRequest());

    expect(listed.map((voice) => voice.id)).toEqual([
      'tts-1',
      'tts-created',
      'missing-type',
      'null-type',
      'number-type',
    ]);
  });

  it.each(['s3-pro-free', 's3-pro', 'drama-3'] as const)(
    'posts %s only in the model header and keeps the bracket prompt out of logs',
    async (model) => {
      const log = vi.spyOn(console, 'info').mockImplementation(() => undefined);
      const fetch_impl = vi.fn<typeof fetch>(async () => mp3Response());
      const request = sampleRequest({
        text: '[laughing]你居然真的来了。',
        model,
        speed: 1.25,
        volume: -2,
      });
      const blob = await createFishAudioAdapter({ fetchImpl: fetch_impl }).synthesize(request);
      expect(fetch_impl).toHaveBeenCalledTimes(1);
      const [url, init] = fetch_impl.mock.calls[0];
      expect(FISH_AUDIO_SPEECH_ENDPOINT).toBe('https://api.fish.audio/v1/tts');
      expect(url).toBe(FISH_AUDIO_SPEECH_ENDPOINT);
      expect(init?.method).toBe('POST');
      expect(init?.headers).toEqual({
        Authorization: 'Bearer fish-secret',
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
        model,
      });
      const body = JSON.parse(String(init?.body));
      expect(body).toEqual(buildFishAudioSpeechPayload(request));
      expect(body).toEqual({
        text: request.text,
        reference_id: 'voice-model-1',
        format: 'mp3',
        normalize: true,
        latency: 'normal',
        prosody: { speed: 1.25, volume: -2, normalize_loudness: true },
      });
      expect(blob.type).toBe('audio/mpeg');
      expect(blob.size).toBe(3);
      expect(JSON.stringify(log.mock.calls)).not.toContain(request.apiKey);
      expect(JSON.stringify(log.mock.calls)).not.toContain(request.text);
    },
  );

  it.each([
    [401, 'API Key 无效'],
    [402, '余额或套餐不可用'],
    [404, 'reference_id 不存在'],
    [422, '请求参数错误'],
    [429, '请求频率限制'],
    [503, 'Fish Audio 服务异常'],
  ] as const)('maps HTTP %i and retains short safe details', async (status, label) => {
    const adapter = createFishAudioAdapter({
      fetchImpl: async () => jsonResponse({ detail: 'safe detail' }, status),
    });
    await expect(adapter.synthesize(sampleRequest())).rejects.toMatchObject({
      code: 'http',
      status,
      message: `Fish Audio 请求失败：${label}（safe detail）`,
    });
  });

  it('rejects invalid JSON, missing fields and malformed HTTP errors without leaking content', async () => {
    const fetch_impl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response('not-json'))
      .mockResolvedValueOnce(jsonResponse({}))
      .mockResolvedValueOnce(new Response('not-json', { status: 404 }))
      .mockResolvedValueOnce(jsonResponse({ message: 'a'.repeat(200) }, 429));
    const adapter = createFishAudioAdapter({ fetchImpl: fetch_impl });
    await expect(adapter.listVoices(sampleRequest())).rejects.toMatchObject({
      code: 'invalid_json',
    });
    await expect(adapter.listVoices(sampleRequest())).rejects.toMatchObject({
      code: 'invalid_json',
    });
    await expect(adapter.checkHealth(sampleRequest())).resolves.toEqual({
      ok: false,
      message: 'Fish Audio 请求失败：模型列表接口不存在',
    });
    await expect(adapter.checkHealth(sampleRequest())).resolves.toEqual({
      ok: false,
      message: `Fish Audio 请求失败：请求频率限制（${'a'.repeat(160)}…）`,
    });
  });

  it.each(['fish-secret', 'Authorization: Bearer opaque', '需要生成的台词', 'Cookie: opaque'])(
    'omits reflected sensitive fields (%#)',
    async (message) => {
      const adapter = createFishAudioAdapter({
        fetchImpl: async () => jsonResponse({ message }, 401),
      });
      await expect(adapter.checkHealth(sampleRequest())).resolves.toEqual({
        ok: false,
        message: 'Fish Audio 请求失败：API Key 无效',
      });
    },
  );

  it('rejects non-MP3 and empty responses', async () => {
    const fetch_impl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse({}))
      .mockResolvedValueOnce(mp3Response(new Uint8Array()));
    const adapter = createFishAudioAdapter({ fetchImpl: fetch_impl });
    await expect(adapter.synthesize(sampleRequest())).rejects.toMatchObject({
      code: 'missing_audio',
    });
    await expect(adapter.synthesize(sampleRequest())).rejects.toMatchObject({
      code: 'missing_audio',
    });
  });

  it('sanitizes network failures and keeps timeout and cancellation distinct', async () => {
    const fetch_impl = vi
      .fn<typeof fetch>(async () => new Promise<Response>(() => undefined))
      .mockRejectedValueOnce(new TypeError('private network error'));
    const adapter = createFishAudioAdapter({ fetchImpl: fetch_impl });
    await expect(adapter.checkHealth(sampleRequest())).resolves.toEqual({
      ok: false,
      message: '无法连接 Fish Audio 服务，请检查网络或代理',
    });
    await expect(adapter.synthesize(sampleRequest({ timeoutMs: 20 }))).rejects.toMatchObject({
      code: 'timeout',
    });
    const controller = new AbortController();
    const pending = adapter.synthesize(
      sampleRequest({ signal: controller.signal, timeoutMs: 1000 }),
    );
    controller.abort();
    await expect(pending).rejects.toMatchObject({ code: 'cancelled' });
    expect(fetch_impl.mock.calls.at(-1)?.[1]?.signal?.aborted).toBe(true);
  });

  it('validates missing keys and unsupported models before any request', async () => {
    const fetch_impl = vi.fn<typeof fetch>();
    const adapter = createFishAudioAdapter({ fetchImpl: fetch_impl });
    await expect(adapter.checkHealth(sampleRequest({ apiKey: '' }))).resolves.toEqual({
      ok: false,
      message: '请先填写 Fish Audio API Key',
    });
    await expect(
      adapter.synthesize(sampleRequest({ model: 'unknown' as FishAudioSynthesisRequest['model'] })),
    ).rejects.toMatchObject({
      code: 'config',
      message: expect.stringContaining('S3 Pro Free、S3 Pro 或 Drama 3'),
    });
    expect(fetch_impl).not.toHaveBeenCalled();
  });
});
