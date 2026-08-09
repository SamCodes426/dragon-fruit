import type { MetadataRoute } from "next";

import { FARM_DESCRIPTION, FARM_NAME } from "@/data/farm";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${FARM_NAME} — Fresh Organic Dragon Fruit`,
    short_name: FARM_NAME,
    description: FARM_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#faf6ee",
    theme_color: "#faf6ee",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
