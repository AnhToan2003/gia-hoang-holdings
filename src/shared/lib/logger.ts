type Level = "debug" | "info" | "warn" | "error";

interface Entry {
  level:     Level;
  message:   string;
  timestamp: string;
  context?:  Record<string, unknown>;
}

function emit(level: Level, message: string, context?: Record<string, unknown>) {
  const entry: Entry = { level, message, timestamp: new Date().toISOString(), ...(context && { context }) };

  if (process.env.NODE_ENV === "production") {
    // TODO Phase 8: ship to Datadog / CloudWatch / Grafana Loki
    // await datadogLogger.log(entry);
    console[level === "debug" ? "log" : level](JSON.stringify(entry));
  } else {
    const ctx = context ? ` ${JSON.stringify(context)}` : "";
    console[level === "debug" ? "log" : level](`[${entry.timestamp}] ${level.toUpperCase()}: ${message}${ctx}`);
  }
}

export const logger = {
  debug: (msg: string, ctx?: Record<string, unknown>) => emit("debug", msg, ctx),
  info:  (msg: string, ctx?: Record<string, unknown>) => emit("info",  msg, ctx),
  warn:  (msg: string, ctx?: Record<string, unknown>) => emit("warn",  msg, ctx),
  error: (msg: string, ctx?: Record<string, unknown>) => emit("error", msg, ctx),
};
