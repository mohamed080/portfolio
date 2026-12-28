import { MetadataRoute } from "next";

const SITE_URL = "https://portfolio-ma-rouge.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    en: `${SITE_URL}/en`,
    ar: `${SITE_URL}/ar`,
    "x-default": `${SITE_URL}/en`,
  };

  // Only real pages: the bare root just redirects to /en, so it is not listed.
  return (["en", "ar"] as const).map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    changeFrequency: "monthly",
    priority: 1.0,
    alternates: { languages },
  }));
}
