import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { I18nProvider } from "@/components/I18nProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { Navbar } from "@/components/Navbar";
import { GA_ID, gaInitScript } from "@/lib/analytics";
import { alternatesFor, locales, ogLocale } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { websiteJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    metadataBase: new URL(siteConfig.url),
    alternates: alternatesFor(lang, "/"),
    openGraph: { type: "website", siteName: siteConfig.name, locale: ogLocale[lang] },
    twitter: { card: "summary_large_image" },
    title: {
      default: pageMeta.home.title[lang],
      template: `%s · ${siteConfig.name}`,
    },
    description: siteConfig.description[lang],
  };
}

export const viewport: Viewport = {
  themeColor: "#050507",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLang();
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/apple-icon.png`,
    // TO CONFIRM: email theo tên miền (vd. contact@aisys.vn) thay cho Gmail trong siteConfig.contactEmail
    email: siteConfig.contactEmail,
    foundingDate: String(siteConfig.foundedYear),
    description: siteConfig.description.en,
    // TO CONFIRM: URL hồ sơ thật của AISys (LinkedIn, GitHub, Facebook...) để thêm vào sameAs; repo chỉ có toolgo.app.
    sameAs: [siteConfig.saasUrl],
    knowsAbout: ["AI agents", "Software engineering", "Penetration testing", "AI security", "SEO"],
  };

  const webJsonLd = websiteJsonLd(lang);

  return (
    <html
      lang={lang}
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webJsonLd) }} />
        {process.env.NODE_ENV === "production" && (
          <>
            <script dangerouslySetInnerHTML={{ __html: gaInitScript }} />
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
          </>
        )}
      </head>
      <body className="min-h-dvh bg-bg text-fg">
        <I18nProvider lang={lang}>
          <Navbar />
          {children}
          <CookieConsent />
        </I18nProvider>
      </body>
    </html>
  );
}
