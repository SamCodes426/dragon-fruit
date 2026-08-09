import { HttpError, request } from "@/lib/http";
import { logger } from "@/lib/logger";

/**
 * The single seam between the forms and a backend.
 *
 * Right now no endpoints are configured, so submissions are validated and
 * acknowledged locally and the UI says so plainly — it never claims a request
 * reached a server that does not exist.
 *
 * To go live, point each entry at a real route:
 *
 *   export const enquiryEndpoints = {
 *     order:   "/api/orders",
 *     visit:   "/api/farm-visits",
 *     bulk:    "/api/bulk-enquiries",
 *     contact: "/api/contact",
 *   };
 *
 * The forms then POST the validated payload as JSON and surface real errors,
 * with no other change required.
 */
export const enquiryEndpoints: Record<EnquiryKind, string | null> = {
  order: null,
  visit: null,
  bulk: null,
  contact: null,
};

export type EnquiryKind = "order" | "visit" | "bulk" | "contact";

export type EnquiryResult = {
  /** `false` when no endpoint is configured — nothing was transmitted. */
  delivered: boolean;
  reference?: string;
};

export class EnquiryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EnquiryError";
  }
}

const FRIENDLY_FAILURE =
  "We couldn't send that just now. Please try again, or reach us on WhatsApp.";

export async function submitEnquiry(
  kind: EnquiryKind,
  payload: Record<string, unknown>,
): Promise<EnquiryResult> {
  const endpoint = enquiryEndpoints[kind];

  if (!endpoint) {
    logger.warn("enquiry captured but not delivered — no endpoint configured", {
      kind,
    });
    // Keeps the submitting state visible long enough to read.
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { delivered: false };
  }

  try {
    const response = await request<{ reference?: string }>(endpoint, {
      method: "POST",
      body: { kind, ...payload },
    });
    return { delivered: true, reference: response?.reference };
  } catch (error) {
    logger.error("enquiry submission failed", {
      kind,
      status: error instanceof HttpError ? error.status : undefined,
    });
    throw new EnquiryError(FRIENDLY_FAILURE);
  }
}
