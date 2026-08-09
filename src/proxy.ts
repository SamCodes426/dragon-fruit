import { NextResponse, type NextRequest } from "next/server";

/**
 * Runs before every matched request. (Next 16 renamed this convention from
 * `middleware` to `proxy`; the API is unchanged.)
 *
 * Attaches a correlation id so server logs, upstream calls and client error
 * reports can be tied together. Extend with auth checks, locale negotiation or
 * A/B bucketing as needed.
 */
export default function proxy(request: NextRequest) {
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-request-id", requestId);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("x-request-id", requestId);
  return response;
}

export const config = {
  // Skip Next internals and static assets — they don't need a correlation id.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)",
  ],
};
