import type { Metadata } from "next";
import { Bricolage_Grotesque, Onest } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteMapSection } from "@/components/site-map-section";
import { seoPages } from "@/data/seo-content";
import { createPageMetadata, localBusinessJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  ...createPageMetadata({
    title: seoPages.home.title,
    description: seoPages.home.description,
    path: "/",
  }),
  title: {
    default: seoPages.home.title,
    template: `%s · ZAN Instal`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className={`${onest.variable} ${bricolage.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <JsonLd data={[websiteJsonLd(), localBusinessJsonLd()]} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteMapSection />
        <SiteFooter />
      </body>
    </html>
  );
}
