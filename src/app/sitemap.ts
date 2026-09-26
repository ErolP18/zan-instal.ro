import type { MetadataRoute } from "next";
import { pageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] =
    [
      { path: "/", priority: 1, changeFrequency: "weekly" },
      { path: "/servicii", priority: 0.9, changeFrequency: "monthly" },
      { path: "/lucrari", priority: 0.8, changeFrequency: "monthly" },
      { path: "/contact", priority: 0.85, changeFrequency: "monthly" },
    ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: pageUrl(path),
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
