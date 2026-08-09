import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { EnquiryError, enquiryEndpoints, submitEnquiry } from "@/lib/enquiries";

afterEach(() => {
  vi.unstubAllGlobals();
  // Restore the shipped default: no backend configured.
  enquiryEndpoints.order = null;
  enquiryEndpoints.contact = null;
});

describe("submitEnquiry with no endpoint configured", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("reports that nothing was delivered", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    await expect(submitEnquiry("order", { name: "Test" })).resolves.toEqual({
      delivered: false,
    });
    // Critically: it must not claim to have sent anything.
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

describe("submitEnquiry with an endpoint configured", () => {
  it("POSTs the payload as JSON and reports delivery", async () => {
    enquiryEndpoints.order = "/api/orders";
    const fetchSpy = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ reference: "ORD-1" }), {
        status: 201,
        headers: { "content-type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchSpy);

    const result = await submitEnquiry("order", { name: "Test" });

    expect(result).toEqual({ delivered: true, reference: "ORD-1" });

    const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/orders");
    expect(init.method).toBe("POST");
    expect(JSON.parse(String(init.body))).toEqual({
      kind: "order",
      name: "Test",
    });
  });

  it("converts an upstream failure into a friendly EnquiryError", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    enquiryEndpoints.contact = "/api/contact";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ message: "boom" }), {
          status: 500,
          headers: { "content-type": "application/json" },
        }),
      ),
    );

    const error = await submitEnquiry("contact", {}).catch(
      (caught: unknown) => caught,
    );

    expect(error).toBeInstanceOf(EnquiryError);
    expect((error as Error).message).toMatch(/WhatsApp/);
  });
});
