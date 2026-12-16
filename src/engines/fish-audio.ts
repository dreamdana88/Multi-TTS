import { fetchWithTimeout, type FetchLike, type TimedHttpResponse } from './http';
import { TtsRequestError } from './request-error';
import { logEngineInfo } from './safe-log';
import {
  FISH_AUDIO_MODELS,
  type FishAudioModel,
  type FishAudioSynthesisRequest,
  type TtsEngineAdapter,
  type VoiceDescriptor,
} from './contract';

export const FISH_AUDIO_API_ORIGIN = 'https://api.fish.audio';
export const FISH_AUDIO_MODEL_ENDPOINT = `${FISH_AUDIO_API_ORIGIN}/model`;
export const FISH_AUDIO_SPEECH_ENDPOINT = `${FISH_AUDIO_API_ORIGIN}/v1/tts`;

const NETWORK_ERROR = '无法连接 Fish Audio 服务，请检查网络或代理';

const FISH_AUDIO_AUDIO_TYPES = new Set([
  'audio/mpeg',
  'audio/mp3',
  'audio/mpeg3',
  'audio/x-mpeg',
  'audio/x-mpeg-3',
]);

const FISH_AUDIO_UNAVAILABLE_STATES = new Set([
  'training',
  'failed',
  'deleted',
  'disabled',
  'unavailable',
]);

export function isFishAudioModel(value: unknown): value is FishAudioModel {
  return FISH_AUDIO_MODELS.some((model) => model === value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeFishAudioApiKey(value: string): string {
  return value
    .trim()
    .replace(/^Bearer\s+/i, '')
    .trim();
}

export function buildFishAudioSpeechPayload(request: FishAudioSynthesisRequest) {
  return {
    text: request.text,
    reference_id: request.referenceId.trim(),
    format: 'mp3' as const,
    normalize: true,
    latency: 'normal' as const,
    prosody: {
      speed: request.speed,
      volume: request.volume,
      normalize_loudness: true,
    },
  };
}

export function buildFishAudioModelUrl(): string {
  return `${FISH_AUDIO_MODEL_ENDPOINT}?self=true&page_size=100&page_number=1`;
}

function assertFishAudioRequest(request: FishAudioSynthesisRequest) {
  if (!normalizeFishAudioApiKey(request.apiKey)) {
    throw new TtsRequestError('请先填写 Fish Audio API Key', 'config');
  }
  if (!isFishAudioModel(request.model)) {
    throw new TtsRequestError('Fish Audio 仅支持 S3 Pro Free、S3 Pro 或 Drama 3', 'config');
  }
  if (!request.referenceId.trim()) {
    throw new TtsRequestError('请先填写 Fish Audio 音色模型 ID', 'config');
  }
  if (!request.text.trim()) {
    throw new TtsRequestError('Fish Audio 合成文本为空', 'config');
  }
  if (!Number.isFinite(request.speed) || request.speed < 0.5 || request.speed > 2) {
    throw new TtsRequestError('Fish Audio 语速必须在 0.5 到 2.0 之间', 'config');
  }
  if (!Number.isFinite(request.volume)) {
    throw new TtsRequestError('Fish Audio 音量必须是有限数字', 'config');
  }
}

function statusMessage(status: number, operation: 'models' | 'synthesize'): string {
  if (status === 401) {
    return 'API Key 无效';
  }
  if (status === 402) {
    return '余额或套餐不可用';
  }
  if (status === 404) {
    return operation === 'synthesize' ? 'reference_id 不存在' : '模型列表接口不存在';
  }
  if (status === 422) {
    return '请求参数错误';
  }
  if (status === 429) {
    return '请求频率限制';
  }
  if (status >= 500) {
    return 'Fish Audio 服务异常';
  }
  return `HTTP ${status}`;
}

async function readErrorDetail(response: TimedHttpResponse, request: FishAudioSynthesisRequest) {
  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    if (error instanceof TtsRequestError && error.code !== 'invalid_json') throw error;
    return '';
  }
  if (!isRecord(payload)) return '';
  const detail = [payload.message, payload.detail]
    .find((value): value is string => typeof value === 'string' && Boolean(value.trim()))
    ?.trim();
  // 上游有时会回显请求内容或鉴权头；可疑信息整段舍弃，而非截断后再脱敏。
  if (
    !detail ||
    detail.includes(normalizeFishAudioApiKey(request.apiKey)) ||
    (request.text.trim() && detail.includes(request.text.trim())) ||
    /authorization|bearer|api[_ -]?key|token|cookie|password|secret|https?:|[\r\n<>]/i.test(detail)
  )
    return '';
  return detail.length > 160 ? `${detail.slice(0, 160)}…` : detail;
}

function parseFishAudioVoiceCatalog(payload: unknown): VoiceDescriptor[] {
  if (!isRecord(payload) || !Array.isArray(payload.items)) {
    throw new TtsRequestError('Fish Audio 模型列表结构无效：缺少 items 数组', 'invalid_json');
  }

  const voices: VoiceDescriptor[] = [];
  for (const item of payload.items) {
    if (!isRecord(item) || typeof item._id !== 'string' || !item._id.trim()) {
      continue;
    }
    if (typeof item.type === 'string' && item.type !== 'tts') {
      continue;
    }
    if (
      (typeof item.state === 'string' && FISH_AUDIO_UNAVAILABLE_STATES.has(item.state)) ||
      item.dmca_taken_down === true ||
      item.pvc_release_state === 'retiring'
    ) {
      continue;
    }

    const id = item._id.trim();
    const title = typeof item.title === 'string' && item.title.trim() ? item.title.trim() : id;
    const description =
      typeof item.description === 'string' && item.description.trim()
        ? [item.description.trim()]
        : undefined;
    const languages = Array.isArray(item.languages)
      ? item.languages.filter(
          (value): value is string => typeof value === 'string' && Boolean(value.trim()),
        )
      : undefined;
    voices.push({
      id,
      name: title,
      description,
      source: 'fish_audio',
      language: languages?.[0],
      languages,
    });
  }
  return voices;
}

function isAudioMp3ContentType(value: string | null): boolean {
  const media = (value ?? '').split(';')[0]?.trim().toLowerCase();
  return FISH_AUDIO_AUDIO_TYPES.has(media);
}

export function createFishAudioAdapter(options?: { fetchImpl?: FetchLike }): TtsEngineAdapter {
  const fetch_impl = options?.fetchImpl ?? fetch;

  async function send<T>(
    request: FishAudioSynthesisRequest,
    operation: 'models' | 'synthesize',
    read: (response: TimedHttpResponse) => Promise<T>,
  ): Promise<T> {
    const api_key = normalizeFishAudioApiKey(request.apiKey);
    if (!api_key) {
      throw new TtsRequestError('请先填写 Fish Audio API Key', 'config');
    }
    const authorization = `Bearer ${api_key}`;
    const models = operation === 'models';
    const init: RequestInit = models
      ? { method: 'GET', headers: { Authorization: authorization, Accept: 'application/json' } }
      : {
          method: 'POST',
          headers: {
            Authorization: authorization,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
            model: request.model,
          },
          body: JSON.stringify(buildFishAudioSpeechPayload(request)),
        };

    let response: TimedHttpResponse | undefined;
    try {
      response = await fetchWithTimeout(
        fetch_impl,
        models ? buildFishAudioModelUrl() : FISH_AUDIO_SPEECH_ENDPOINT,
        { ...init, signal: request.signal },
        request.timeoutMs,
      );
      if (!response.ok) {
        const detail = await readErrorDetail(response, request);
        const label = statusMessage(response.status, operation);
        throw new TtsRequestError(
          `Fish Audio 请求失败：${label}${detail ? `（${detail}）` : ''}`,
          'http',
          response.status,
        );
      }
      return await read(response);
    } catch (error) {
      if (error instanceof TtsRequestError) throw error;
      throw new TtsRequestError(NETWORK_ERROR, 'http');
    } finally {
      response?.close();
    }
  }

  function listModels(request: FishAudioSynthesisRequest) {
    return send(request, 'models', async (response) =>
      parseFishAudioVoiceCatalog(await response.json()),
    );
  }

  return {
    id: 'fish_audio',
    async checkHealth(request) {
      if (request.engine !== 'fish_audio') {
        throw new TtsRequestError('Fish Audio 适配器收到了错误的引擎请求', 'config');
      }
      try {
        const voices = await listModels(request);
        return { ok: true, message: `Fish Audio 服务在线，可用音色模型 ${voices.length} 个` };
      } catch (error) {
        return {
          ok: false,
          message: error instanceof TtsRequestError ? error.message : NETWORK_ERROR,
        };
      }
    },
    async listVoices(request) {
      if (request.engine !== 'fish_audio') {
        throw new TtsRequestError('Fish Audio 适配器收到了错误的引擎请求', 'config');
      }
      return listModels(request);
    },
    async synthesize(request) {
      if (request.engine !== 'fish_audio') {
        throw new TtsRequestError('Fish Audio 适配器收到了错误的引擎请求', 'config');
      }
      assertFishAudioRequest(request);
      logEngineInfo('fish_audio', 'synthesize', {
        model: request.model,
        speed: request.speed,
        volume: request.volume,
        text: request.text,
      });
      return send(request, 'synthesize', async (response) => {
        if (!isAudioMp3ContentType(response.headers.get('content-type'))) {
          throw new TtsRequestError(
            'Fish Audio 合成失败：响应类型不是 MP3 音频',
            'missing_audio',
            response.status,
          );
        }
        const blob = await response.blob();
        if (!blob || blob.size <= 0) {
          throw new TtsRequestError('Fish Audio 合成失败：返回的音频为空', 'missing_audio');
        }
        return new Blob([await blob.arrayBuffer()], { type: 'audio/mpeg' });
      });
    },
  };
}
