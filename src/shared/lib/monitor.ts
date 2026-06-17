export interface PerfMark {
  label:     string;
  startedAt: number;
}

export function startTimer(label: string): PerfMark {
  return { label, startedAt: Date.now() };
}

export function endTimer(mark: PerfMark): number {
  const ms = Date.now() - mark.startedAt;
  // TODO Phase 8: ship to Vercel Analytics / Datadog APM
  // await analytics.track({ event: "perf", label: mark.label, durationMs: ms });
  if (process.env.NODE_ENV === "development") {
    console.log(`[PERF] ${mark.label}: ${ms}ms`);
  }
  return ms;
}

export async function withMonitor<T>(label: string, fn: () => Promise<T>): Promise<T> {
  const mark = startTimer(label);
  try {
    const result = await fn();
    endTimer(mark);
    return result;
  } catch (err) {
    endTimer(mark);
    throw err;
  }
}
