import { MetadataRoute } from "next";

const SITE_URL = "https://portfolio-ma-rouge.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Only the API is private. /_next/ must stay crawlable:
        // Google needs its CSS, JS and optimized images to render the page.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
