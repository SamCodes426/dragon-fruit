import { z } from "zod";

/**
 * Validated environment access.
 *
 * Import `env` everywhere instead of touching `process.env` — ESLint enforces
 * this. Invalid or missing variables fail loudly at startup rather than
 * surfacing as `undefined` deep inside a request handler.
 */

const serverSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  /** Upstream API the server-side fetcher talks to. */
  API_BASE_URL: z.url().optional(),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
});

const clientSchema = z.object({
  /** Canonical, absolute origin. Used for metadata, sitemap and robots. */
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
  NEXT_PUBLIC_APP_ENV: z
    .enum(["development", "preview", "production"])
    .default("development"),
});

/**
 * Next.js inlines `process.env.NEXT_PUBLIC_*` only for *literal* member
 * accesses, so every key has to be spelled out here.
 */
const runtimeEnv = {
  NODE_ENV: process.env.NODE_ENV,
  API_BASE_URL: process.env.API_BASE_URL,
  LOG_LEVEL: process.env.LOG_LEVEL,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
};

type ServerEnv = z.infer<typeof serverSchema>;
type ClientEnv = z.infer<typeof clientSchema>;
export type Env = ServerEnv & ClientEnv;

const isServer = typeof window === "undefined";
const skipValidation = process.env.SKIP_ENV_VALIDATION === "true";

function parseEnv(): Env {
  if (skipValidation) {
    // Docker/CI image builds run before secrets are injected.
    return runtimeEnv as unknown as Env;
  }

  const schema = isServer
    ? serverSchema.extend(clientSchema.shape)
    : clientSchema;
  const parsed = schema.safeParse(runtimeEnv);

  if (!parsed.success) {
    const issues = parsed.error.issues
      .map(
        (issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`,
      )
      .join("\n");
    throw new Error(`Invalid environment variables:\n${issues}`);
  }

  return parsed.data as Env;
}

const parsedEnv = parseEnv();

const serverOnlyKeys = new Set<string>(Object.keys(serverSchema.shape));

export const env = new Proxy(parsedEnv, {
  get(target, prop) {
    if (typeof prop !== "string") return Reflect.get(target, prop);
    if (!isServer && serverOnlyKeys.has(prop)) {
      throw new Error(
        `Attempted to read server-only env var "${prop}" from the browser. ` +
          `Move the code to a server component/route handler, or expose it as NEXT_PUBLIC_*.`,
      );
    }
    return Reflect.get(target, prop);
  },
}) as Readonly<Env>;
