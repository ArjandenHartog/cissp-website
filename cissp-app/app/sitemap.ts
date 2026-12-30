import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://cissp.arjandenhartog.com/" }, { url: "https://cissp.arjandenhartog.com/privacy" }];
}
