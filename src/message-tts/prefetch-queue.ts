import type { TtsEngineId } from '../engines';
import type { EnsureAudioResult } from './message-decoration';

type Scope = { message_id: number; swipe_id: number; segment_key: string; force?: boolean };
type Job = Scope & {
  engine: TtsEngineId;
  background?: boolean;
  lookup(signal: AbortSignal): Promise<{ cache_key: string; cached: Blob | null }>;
  run(
    cache_key: string,
    signal: AbortSignal,
    claimWrite: () => boolean,
  ): Promise<EnsureAudioResult>;
};
type Waiter = {
  scope: Scope;
  resolve: (result: EnsureAudioResult) => void;
  reject: (error: unknown) => void;
};
type Task = {
  job: Job;
  controller: AbortController;
  waiters: Set<Waiter>;
  cache_key?: string;
  skipWrite?: boolean;
};

function local(task: Task) {
  return task.job.engine === 'index_tts' || task.job.engine === 'local_gsvi';
}

export function createSynthesisQueue(getLimit: () => number) {
  const pending: Task[] = [];
  const active = new Set<Task>();
  const shared = new Map<string, Task>();

  function forget(task: Task) {
    const index = pending.indexOf(task);
    if (index >= 0) pending.splice(index, 1);
    if (task.cache_key && shared.get(task.cache_key) === task) shared.delete(task.cache_key);
  }

  async function execute(task: Task, cache_key: string) {
    active.add(task);
    try {
      const result = await task.job.run(cache_key, task.controller.signal, () => {
        // 普通请求仍服务自己的等待者，但迟到时不能覆盖已重新生成的同一音频。
        const ordinary = shared.get(cache_key);
        if (task.job.force && ordinary) ordinary.skipWrite = true;
        return !task.skipWrite;
      });
      task.waiters.forEach((waiter) => waiter.resolve(result));
    } catch (error) {
      task.waiters.forEach((waiter) => waiter.reject(error));
    } finally {
      active.delete(task);
      forget(task);
      drain();
    }
  }

  function drain() {
    while (pending.length && active.size < getLimit()) {
      const task = pending[0];
      if (!task.cache_key || (active.size && (local(task) || [...active].some(local)))) return;
      pending.shift();
      void execute(task, task.cache_key);
    }
  }

  function cancel(matches: (scope: Scope) => boolean = () => true) {
    for (const task of [...pending, ...active]) {
      for (const waiter of task.waiters) {
        if (!matches(waiter.scope)) continue;
        task.waiters.delete(waiter);
        waiter.resolve({ cancelled: true });
      }
      if (!task.waiters.size) {
        forget(task);
        task.controller.abort();
      }
    }
    queueMicrotask(drain);
  }

  async function prepare(task: Task, waiter: Waiter) {
    try {
      const { cache_key, cached } = await task.job.lookup(task.controller.signal);
      if (task.controller.signal.aborted) return;
      const existing = !task.job.force && shared.get(cache_key);
      if (cached) {
        waiter.resolve({ blob: cached });
      } else if (existing) {
        existing.waiters.add(waiter);
        // 合并时取更靠前的位置，保留手动插队和原台词顺序。
        const index = pending.indexOf(task);
        const other = pending.indexOf(existing);
        if (other > index) {
          pending.splice(other, 1);
          pending.splice(index, 0, existing);
        }
      } else {
        task.cache_key = cache_key;
        if (!task.job.force) shared.set(cache_key, task);
      }
    } catch (error) {
      waiter.reject(error);
    } finally {
      if (!task.cache_key) forget(task);
      drain();
    }
  }

  function enqueue(job: Job): Promise<EnsureAudioResult> {
    if (job.force) cancel((scope) => Boolean(scope.force && scope.segment_key === job.segment_key));
    return new Promise((resolve, reject) => {
      const waiter = { scope: job, resolve, reject };
      const task = { job, controller: new AbortController(), waiters: new Set([waiter]) };
      // 先占位再并行查缓存，避免异步哈希或 IndexedDB 乱序，也能及时取消。
      if (job.background) pending.push(task);
      else pending.unshift(task);
      void prepare(task, waiter);
    });
  }

  return { enqueue, cancel };
}
