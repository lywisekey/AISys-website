import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { I18nProvider } from "@/components/I18nProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { Navbar } from "@/components/Navbar";
import { gaInitScript } from "@/lib/analytics";
import { WebVitals } from "@/components/WebVitals";
import { alternatesFor, locales, localizePath, ogLocale } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { ORG_ID, websiteJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";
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
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/apple-icon.png`,
    // AISys là thương hiệu của Linkosys Inc. (chủ site xác nhận 2026-12-27): khai báo qua parentOrganization,
    // không đặt legalName = Linkosys nữa để schema chỉ mô tả một quan hệ (audit F18).
    email: siteConfig.contactEmail,
    telephone: siteConfig.phone.tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    parentOrganization: { "@type": "Organization", name: siteConfig.legalName, url: siteConfig.parentUrl },
    foundingDate: String(siteConfig.foundedYear),
    description: siteConfig.description.en,
    // Chỉ dùng thông tin đã có trên site: email, điện thoại và 2 ngôn ngữ (EN, VI) mà site đang phục vụ.
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.contactEmail,
        telephone: siteConfig.phone.tel,
        url: siteConfig.url + localizePath(lang, routes.contact),
        availableLanguage: ["English", "Vietnamese"],
      },
    ],
    // Thị trường chủ site xác nhận 2026-12-28: Việt Nam, EU, Mỹ.
    areaServed: [
      { "@type": "Country", name: "Vietnam" },
      { "@type": "Place", name: "European Union" },
      { "@type": "Country", name: "United States" },
    ],
    // Bỏ toolgo.app khỏi sameAs: đó là sản phẩm, không phải hồ sơ của AISys (audit F19).
    // TO CONFIRM: URL hồ sơ thật của AISys (LinkedIn công ty, GitHub, Clutch...) rồi thêm lại sameAs.
    knowsAbout: ["AI agents", "LLM red teaming", "AI penetration testing", "AI software engineering", "AI SEO"],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webJsonLd) }} />
        {process.env.NODE_ENV === "production" && (
          // gtag.js do gaInitScript tự tải khi được phép (không tải trước khi khách ở VN/EU đồng ý)
          <script dangerouslySetInnerHTML={{ __html: gaInitScript }} />
        )}
      </head>
      <body className="min-h-dvh bg-bg text-fg">
        <I18nProvider lang={lang}>
          <Navbar />
          {children}
          <CookieConsent />
          {process.env.NODE_ENV === "production" && <WebVitals />}
          {/* Chat widget (ringo.dxvn.tech): nạp khi trình duyệt rảnh sau lúc tải trang, không làm chậm LCP.
              Domain phải có trong CSP (script-src, frame-src) và Permissions-Policy (microphone) ở next.config.ts. */}
          <Script
            src="https://ringo.dxvn.tech/widget.js"
            strategy="lazyOnload"
            data-widget-key="7603ba6d-04be-4b7f-bb13-915e01cc8b89"
            data-color="#0f766e"
            data-label="Chat"
            data-theme="light"
          />
        </I18nProvider>
      </body>
    </html>
  );
}
