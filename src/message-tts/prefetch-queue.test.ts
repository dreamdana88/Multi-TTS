import { describe, expect, it, vi } from 'vitest';
import { createSynthesisQueue } from './prefetch-queue';

type Job = Parameters<ReturnType<typeof createSynthesisQueue>['enqueue']>[0];

function job(key: string, overrides: Partial<Job> = {}): Job {
  return {
    message_id: 1,
    swipe_id: 0,
    segment_key: key,
    engine: 'minimax',
    background: true,
    lookup: async () => ({ cache_key: key, cached: null }),
    run: async () => ({ blob: new Blob([key]) }),
    ...overrides,
  };
}

function gate() {
  let release!: () => void;
  const wait = new Promise<void>((resolve) => {
    release = resolve;
  });
  return { release, wait };
}

describe('createSynthesisQueue', () => {
  it('cancels before a cache lookup settles and never dispatches the job', async () => {
    const queue = createSynthesisQueue(() => 1);
    const lookup = gate();
    const run = vi.fn();
    const result = queue.enqueue(
      job('a', {
        lookup: async () => {
          await lookup.wait;
          return { cache_key: 'a', cached: null };
        },
        run,
      }),
    );
    queue.cancel();
    await expect(result).resolves.toEqual({ cancelled: true });
    lookup.release();
    await lookup.wait;
    await Promise.resolve();
    expect(run).not.toHaveBeenCalled();
  });

  it('keeps the earlier position on out-of-order cache misses and promotes a shared manual request', async () => {
    const queue = createSynthesisQueue(() => 1);
    const first = gate();
    const seen: string[] = [];
    const run: Job['run'] = async (key) => {
      seen.push(key);
      if (key === '1') await first.wait;
      return { blob: new Blob([key]) };
    };
    const tasks = ['1', '2', '3', '4', '5'].map((key) => queue.enqueue(job(key, { run })));
    await Promise.resolve();
    expect(seen).toEqual(['1']);
    const manual = queue.enqueue(job('5', { run, background: false, message_id: 2 }));
    await Promise.resolve();
    first.release();
    const results = await Promise.all(tasks);
    expect(await manual).toBe(results[4]);
    expect(seen).toEqual(['1', '5', '2', '3', '4']);
  });

  it('shares a running request across scopes until its last waiter is cancelled', async () => {
    const queue = createSynthesisQueue(() => 1);
    const first = gate();
    const run = vi.fn(async (_key: string, _signal: AbortSignal) => {
      await first.wait;
      return { blob: new Blob(['a']) };
    });
    const one = queue.enqueue(job('a', { run }));
    const two = queue.enqueue(job('a', { message_id: 2, run }));
    await Promise.resolve();
    expect(run).toHaveBeenCalledTimes(1);
    const signal = run.mock.calls[0][1];
    queue.cancel((scope) => scope.message_id === 1);
    expect(await one).toEqual({ cancelled: true });
    expect(signal.aborted).toBe(false);
    queue.cancel((scope) => scope.message_id === 2);
    expect(await two).toEqual({ cancelled: true });
    expect(signal.aborted).toBe(true);
    first.release();
  });

  it('cancels only the old swipe, including queued duplicates with an unrelated waiter', async () => {
    const queue = createSynthesisQueue(() => 1);
    const start = gate();
    const seen: string[] = [];
    const run: Job['run'] = async (key) => {
      seen.push(key);
      await start.wait;
      return { blob: new Blob([key]) };
    };
    const old = queue.enqueue(job('old', { run }));
    const skipped = queue.enqueue(job('skipped', { run }));
    const shared = queue.enqueue(job('shared', { run }));
    const current = queue.enqueue(job('shared', { run, swipe_id: 1 }));
    const other = queue.enqueue(job('other', { run, message_id: 2 }));
    await Promise.resolve();
    queue.cancel((scope) => scope.message_id === 1 && scope.swipe_id !== 1);
    expect(await Promise.all([old, skipped, shared])).toEqual(Array(3).fill({ cancelled: true }));
    start.release();
    const results = await Promise.all([current, other]);
    expect(results.every((item) => item.blob)).toBe(true);
    expect(seen).toEqual(['old', 'shared', 'other']);
  });

  it('continues after lookup and synthesis failures without overlapping a local and a remote job', async () => {
    const queue = createSynthesisQueue(() => 3);
    const remote = gate();
    const local = gate();
    const seen: string[] = [];
    const run: Job['run'] = async (key) => {
      seen.push(key);
      if (key === 'remote') await remote.wait;
      if (key === 'local') {
        await local.wait;
        throw new Error('synthesis');
      }
      return { blob: new Blob([key]) };
    };
    const tasks = [
      queue.enqueue(
        job('bad-lookup', {
          lookup: async () => {
            throw new Error('lookup');
          },
        }),
      ),
      queue.enqueue(job('remote', { run, engine: 'fish_audio' })),
      queue.enqueue(job('local', { run, engine: 'local_gsvi' })),
      queue.enqueue(job('next', { run })),
    ];
    const results = Promise.allSettled(tasks);
    await Promise.resolve();
    expect(seen).toEqual(['remote']);
    remote.release();
    await tasks[1];
    expect(seen).toEqual(['remote', 'local']);
    local.release();
    expect((await results).map((item) => item.status)).toEqual([
      'rejected',
      'fulfilled',
      'rejected',
      'fulfilled',
    ]);
    expect(seen).toEqual(['remote', 'local', 'next']);
  });
});
