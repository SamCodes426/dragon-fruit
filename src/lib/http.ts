import { type ZodType } from "zod";

import { logger } from "@/lib/logger";

/** Thrown for any non-2xx response so callers can branch on `status`. */
export class HttpError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly url: string,
    readonly body?: unknown,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export type RequestOptions<T> = Omit<RequestInit, "body"> & {
  /** Serialized to JSON automatically unless it is already a string/FormData. */
  body?: unknown;
  /** Validate the response payload; the parsed value is what you get back. */
  schema?: ZodType<T>;
  /** Abort the request after N milliseconds. Defaults to 10s. */
  timeoutMs?: number;
  searchParams?: Record<string, string | number | boolean | undefined>;
};

const DEFAULT_TIMEOUT_MS = 10_000;

function buildUrl(
  url: string,
  searchParams: RequestOptions<unknown>["searchParams"],
): string {
  if (!searchParams) return url;
  const entries = Object.entries(searchParams).filter(
    (entry): entry is [string, string | number | boolean] =>
      entry[1] !== undefined,
  );
  if (entries.length === 0) return url;
  const query = new URLSearchParams(
    entries.map(([key, value]) => [key, String(value)]),
  );
  return `${url}${url.includes("?") ? "&" : "?"}${query.toString()}`;
}

/**
 * `fetch` with timeouts, JSON handling, typed errors and optional runtime
 * validation. Works in server components, route handlers and the browser.
 */
export async function request<T = unknown>(
  url: string,
  {
    schema,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    searchParams,
    body,
    headers,
    ...init
  }: RequestOptions<T> = {},
): Promise<T> {
  const target = buildUrl(url, searchParams);
  const isPlainBody =
    body === undefined ||
    typeof body === "string" ||
    body instanceof FormData ||
    body instanceof URLSearchParams;

  const response = await fetch(target, {
    ...init,
    body: isPlainBody ? (body as BodyInit | undefined) : JSON.stringify(body),
    headers: {
      Accept: "application/json",
      ...(isPlainBody ? {} : { "Content-Type": "application/json" }),
      ...headers,
    },
    signal: init.signal ?? AbortSignal.timeout(timeoutMs),
  }).catch((error: unknown) => {
    logger.error("http request failed", { url: target, error: String(error) });
    throw error;
  });

  const contentType = response.headers.get("content-type") ?? "";
  const payload: unknown = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new HttpError(
      `${init.method ?? "GET"} ${target} failed with ${response.status}`,
      response.status,
      target,
      payload,
    );
  }

  return schema ? schema.parse(payload) : (payload as T);
}
