import { env } from "@/env";

/**
 * Minimal structured logger. Emits single-line JSON in production so log
 * aggregators can parse it, and readable output in development.
 *
 * Swap the `emit` implementation for pino/winston/OpenTelemetry when you need
 * transports — call sites stay unchanged.
 */

const LEVELS = ["debug", "info", "warn", "error"] as const;
export type LogLevel = (typeof LEVELS)[number];

type LogContext = Record<string, unknown>;

const isServer = typeof window === "undefined";
const configuredLevel: LogLevel = isServer ? env.LOG_LEVEL : "warn";
const threshold = LEVELS.indexOf(configuredLevel);

function shouldLog(level: LogLevel): boolean {
  return LEVELS.indexOf(level) >= threshold;
}

function emit(level: LogLevel, message: string, context?: LogContext): void {
  if (!shouldLog(level)) return;

  const entry = {
    level,
    time: new Date().toISOString(),
    message,
    ...context,
  };

  const write =
    level === "error" || level === "warn" ? console.error : console.log; // eslint-disable-line no-console

  if (env.NEXT_PUBLIC_APP_ENV === "development") {
    write(`[${level}] ${message}`, context ?? "");
    return;
  }

  write(JSON.stringify(entry));
}

export const logger = {
  debug: (message: string, context?: LogContext) =>
    emit("debug", message, context),
  info: (message: string, context?: LogContext) =>
    emit("info", message, context),
  warn: (message: string, context?: LogContext) =>
    emit("warn", message, context),
  error: (message: string, context?: LogContext) =>
    emit("error", message, context),
  /** Bind fields (request id, user id, ...) onto every subsequent call. */
  child: (bindings: LogContext) => ({
    debug: (message: string, context?: LogContext) =>
      emit("debug", message, { ...bindings, ...context }),
    info: (message: string, context?: LogContext) =>
      emit("info", message, { ...bindings, ...context }),
    warn: (message: string, context?: LogContext) =>
      emit("warn", message, { ...bindings, ...context }),
    error: (message: string, context?: LogContext) =>
      emit("error", message, { ...bindings, ...context }),
  }),
};
