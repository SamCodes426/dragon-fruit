import { FARM_DESCRIPTION, FARM_NAME } from "@/data/farm";
import { env } from "@/env";

export const siteConfig = {
  name: FARM_NAME,
  description: FARM_DESCRIPTION,
  /** Canonical origin. Set NEXT_PUBLIC_APP_URL in the environment. */
  url: env.NEXT_PUBLIC_APP_URL,
  locale: "en_IN",
} as const;

export type SiteConfig = typeof siteConfig;
