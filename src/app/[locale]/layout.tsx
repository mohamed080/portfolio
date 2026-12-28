import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import { routing } from "@/i18n/routing";
import { Inter, Noto_Naskh_Arabic } from "next/font/google";
import "../globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/layout/CustomCursor";
import PageLoader from "@/components/layout/PageLoader";
import JsonLd from "@/components/seo/JsonLd";
import MotionPreferences from "@/components/providers/MotionPreferences";

/* ---------------- Fonts (BEST WAY) ---------------- */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const arabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  preload: false,
});

/* ---------------- Metadata ---------------- */
const SITE_URL = "https://portfolio-ma-rouge.vercel.app";

type MetadataProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: MetadataProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const isArabic = locale === "ar";
  const pageUrl = `${SITE_URL}/${locale}`;

  return {
    metadataBase: new URL(SITE_URL),

    title: {
      default: t("title"),
      template: "%s | Mohamed Ayman",
    },

    description: t("description"),

    keywords: [
      "Mohamed Ayman",
      "Mohamed Ayman developer",
      "Mohamed Ayman portfolio",
      "Full-Stack Developer Egypt",
      "Frontend Developer Egypt",
      "React Developer",
      "Next.js Developer",
      "Node.js Developer",
      "TypeScript Developer",
      "مطور ويب",
      "مطور واجهات أمامية",
      "مطور Full-Stack",
    ],

    authors: [{ name: "Mohamed Ayman", url: SITE_URL }],
    creator: "Mohamed Ayman",
    publisher: "Mohamed Ayman",

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    // Each locale is its own canonical page; hreflang links the two versions.
    alternates: {
      canonical: pageUrl,
      languages: {
        en: `${SITE_URL}/en`,
        ar: `${SITE_URL}/ar`,
        "x-default": `${SITE_URL}/en`,
      },
    },

    openGraph: {
      type: "website",
      locale: isArabic ? "ar_EG" : "en_US",
      alternateLocale: isArabic ? "en_US" : "ar_EG",
      url: pageUrl,
      siteName: t("site_name"),
      title: t("title"),
      description: t("og_description"),
    },

    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("og_description"),
    },

    category: "technology",
  };
}

/* ---------------- Locale Params ---------------- */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

/* ---------------- Layout ---------------- */
export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ar")) {
    notFound();
  }

  const messages = await getMessages();
  const isRTL = locale === "ar";

  return (
    <html lang={locale} dir={isRTL ? "rtl" : "ltr"} className={`${inter.variable} ${arabic.variable}`} suppressHydrationWarning>
      <body className="noise font-sans">
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem>
          <NextIntlClientProvider messages={messages}>
            <MotionPreferences>
              <JsonLd />
              <PageLoader />
              <CustomCursor />
              <Header />
              <main id="main-content">{children}</main>
              <Footer />
            </MotionPreferences>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
