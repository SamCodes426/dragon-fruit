import { describe, expect, it, vi } from "vitest";

import type * as FarmData from "@/data/farm";
import { faqs } from "@/data/faqs";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  localBusinessJsonLd,
  organizationJsonLd,
} from "@/lib/structured-data";

describe("organizationJsonLd", () => {
  it("describes the farm with absolute URLs", () => {
    const data = organizationJsonLd();
    expect(data["@type"]).toBe("Organization");
    expect(String(data.logo)).toMatch(/^https?:\/\//);
  });
});

describe("localBusinessJsonLd", () => {
  // The whole point of the flag: never publish placeholder contact details as
  // machine-readable business data.
  it("returns null while the contact details are placeholders", () => {
    expect(localBusinessJsonLd()).toBeNull();
  });

  it("emits a LocalBusiness once the details are marked verified", async () => {
    vi.resetModules();
    vi.doMock("@/data/farm", async () => {
      const actual = await vi.importActual<typeof FarmData>("@/data/farm");
      return { ...actual, HAS_VERIFIED_CONTACT_DETAILS: true };
    });

    const { localBusinessJsonLd: gated } =
      await import("@/lib/structured-data");
    const data = gated();

    expect(data).not.toBeNull();
    expect(data?.["@type"]).toBe("LocalBusiness");
    expect(data?.address).toMatchObject({ addressCountry: "IN" });

    vi.doUnmock("@/data/farm");
    vi.resetModules();
  });
});

describe("faqJsonLd", () => {
  it("mirrors every published question", () => {
    const data = faqJsonLd();
    const entities = data.mainEntity as { name: string }[];

    expect(data["@type"]).toBe("FAQPage");
    expect(entities).toHaveLength(faqs.length);
    expect(entities[0]?.name).toBe(faqs[0]?.question);
  });
});

describe("breadcrumbJsonLd", () => {
  it("numbers the trail from one and resolves absolute URLs", () => {
    const data = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Order", path: "/order" },
    ]);
    const items = data.itemListElement as {
      position: number;
      item: string;
    }[];

    expect(items.map((i) => i.position)).toEqual([1, 2]);
    expect(items[1]?.item).toMatch(/\/order$/);
  });
});
