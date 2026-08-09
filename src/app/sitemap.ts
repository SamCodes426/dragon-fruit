import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

const routes = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/order", changeFrequency: "weekly", priority: 0.9 },
  { path: "/farm-visit", changeFrequency: "monthly", priority: 0.8 },
  { path: "/dragon-fruit", changeFrequency: "monthly", priority: 0.7 },
  { path: "/our-farm", changeFrequency: "monthly", priority: 0.7 },
  { path: "/farming", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.6 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: new URL(route.path, siteConfig.url).toString(),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
