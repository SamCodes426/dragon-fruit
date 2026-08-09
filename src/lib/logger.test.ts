import { beforeEach, describe, expect, it, vi } from "vitest";

import { logger } from "@/lib/logger";

// jsdom stands in for the browser here, where the logger is pinned to `warn`
// so debug/info chatter never reaches a user's console.
describe("logger in a browser environment", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "log").mockImplementation(() => {});
  });

  it("writes warnings and errors to console.error", () => {
    logger.warn("careful");
    logger.error("broken", { code: 500 });

    expect(console.error).toHaveBeenCalledTimes(2);
    expect(console.error).toHaveBeenNthCalledWith(1, "[warn] careful", "");
    expect(console.error).toHaveBeenNthCalledWith(2, "[error] broken", {
      code: 500,
    });
  });

  it("suppresses levels below the configured threshold", () => {
    logger.debug("noisy");
    logger.info("also noisy");

    expect(console.log).not.toHaveBeenCalled();
    expect(console.error).not.toHaveBeenCalled();
  });

  it("merges child bindings into every record", () => {
    logger.child({ requestId: "abc" }).error("failed", { attempt: 2 });

    expect(console.error).toHaveBeenCalledWith("[error] failed", {
      requestId: "abc",
      attempt: 2,
    });
  });

  it("lets a call-site field override a binding", () => {
    logger.child({ requestId: "abc" }).warn("retry", { requestId: "xyz" });

    expect(console.error).toHaveBeenCalledWith("[warn] retry", {
      requestId: "xyz",
    });
  });

  it("exposes the full level set on children", () => {
    const child = logger.child({ scope: "test" });
    child.debug("d");
    child.info("i");

    expect(console.log).not.toHaveBeenCalled();
  });
});
