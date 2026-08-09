import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { HttpError, request } from "@/lib/http";

type FetchArgs = [input: string, init: RequestInit];

function mockFetch(response: Response) {
  const spy = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", spy);
  return spy;
}

function jsonResponse(body: unknown, init: ResponseInit = {}) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
    ...init,
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("request", () => {
  it("parses a JSON response", async () => {
    mockFetch(jsonResponse({ id: 1 }));
    await expect(request("https://api.test/thing")).resolves.toEqual({ id: 1 });
  });

  it("returns text when the response is not JSON", async () => {
    mockFetch(
      new Response("pong", { headers: { "content-type": "text/plain" } }),
    );
    await expect(request("https://api.test/ping")).resolves.toBe("pong");
  });

  it("validates the payload when a schema is supplied", async () => {
    mockFetch(jsonResponse({ id: 1, name: "a" }));
    const schema = z.object({ id: z.number(), name: z.string() });

    await expect(
      request("https://api.test/thing", { schema }),
    ).resolves.toEqual({ id: 1, name: "a" });
  });

  it("rejects when the payload does not match the schema", async () => {
    mockFetch(jsonResponse({ id: "not-a-number" }));
    const schema = z.object({ id: z.number() });

    await expect(
      request("https://api.test/thing", { schema }),
    ).rejects.toThrow();
  });

  it("throws HttpError carrying the status and parsed body", async () => {
    mockFetch(jsonResponse({ message: "nope" }, { status: 403 }));

    const error = await request("https://api.test/thing").catch(
      (caught: unknown) => caught,
    );

    expect(error).toBeInstanceOf(HttpError);
    expect(error).toMatchObject({
      status: 403,
      url: "https://api.test/thing",
      body: { message: "nope" },
    });
  });

  it("appends defined search params and drops undefined ones", async () => {
    const spy = mockFetch(jsonResponse({}));

    await request("https://api.test/search", {
      searchParams: { q: "dragon", page: 2, draft: undefined },
    });

    const [url] = spy.mock.calls[0] as FetchArgs;
    expect(url).toBe("https://api.test/search?q=dragon&page=2");
  });

  it("joins onto an existing query string", async () => {
    const spy = mockFetch(jsonResponse({}));

    await request("https://api.test/search?a=1", { searchParams: { b: "2" } });

    const [url] = spy.mock.calls[0] as FetchArgs;
    expect(url).toBe("https://api.test/search?a=1&b=2");
  });

  it("serializes object bodies as JSON and sets the content type", async () => {
    const spy = mockFetch(jsonResponse({}));

    await request("https://api.test/thing", {
      method: "POST",
      body: { name: "dragon" },
    });

    const [, init] = spy.mock.calls[0] as FetchArgs;
    expect(init.body).toBe('{"name":"dragon"}');
    expect(init.headers).toMatchObject({ "Content-Type": "application/json" });
  });

  it("passes FormData through untouched, without a JSON content type", async () => {
    const spy = mockFetch(jsonResponse({}));
    const form = new FormData();
    form.set("name", "dragon");

    await request("https://api.test/upload", { method: "POST", body: form });

    const [, init] = spy.mock.calls[0] as FetchArgs;
    expect(init.body).toBe(form);
    expect(init.headers).not.toHaveProperty("Content-Type");
  });

  it("rethrows network failures", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    await expect(request("https://api.test/thing")).rejects.toThrow("offline");
  });
});
