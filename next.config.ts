import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Whether this deployment is actually served over TLS, taken from the canonical
 * URL rather than NODE_ENV — `next start` on plain HTTP is still NODE_ENV=production.
 *
 * `upgrade-insecure-requests` and HSTS are only meaningful on an HTTPS origin.
 * Sending the former over HTTP rewrites every asset request to https://, which
 * Chrome and Firefox quietly exempt for localhost but WebKit does not — Safari
 * ends up with no CSS, no JS and no images at all.
 */
const servesOverHttps = (
  process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
).startsWith("https://");

/**
 * Baseline security headers applied to every response.
 *
 * The CSP below is static-rendering friendly: it allows inline scripts because
 * the App Router inlines its RSC payload. To tighten it to a nonce-based
 * `strict-dynamic` policy you must emit the nonce from `src/proxy.ts`, which
 * opts affected routes out of static rendering. See README.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(servesOverHttps ? ["upgrade-insecure-requests"] : []),
]
  .join("; ")
  .concat(";");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  // Ignored by browsers on non-secure origins; omitted there to keep the
  // response headers honest about what this deployment actually enforces.
  ...(servesOverHttps
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Emit a self-contained server bundle for the Docker image. Left off by
  // default so `next start` and platform adapters (Vercel etc.) behave normally.
  output: process.env.BUILD_STANDALONE === "true" ? "standalone" : undefined,

  images: {
    // Add remote CDNs here rather than disabling optimization.
    remotePatterns: [],
  },

  experimental: {
    // Tree-shake barrel-heavy icon/util packages.
    optimizePackageImports: ["lucide-react"],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
