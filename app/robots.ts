import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = "https://storykeeper-whitelabel.example";
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${base}/sitemap.xml`
  };
}
