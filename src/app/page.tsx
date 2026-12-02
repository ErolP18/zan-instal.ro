import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { HomeContactStrip } from "@/components/home-contact-strip";
import { HomeHero } from "@/components/home-hero";
import { HomeServicesStrip } from "@/components/home-services-strip";
import { JsonLd } from "@/components/json-ld";
import { WorksSlideshow } from "@/components/works-slideshow";
import { faqItems } from "@/data/faq";
import { seoPages } from "@/data/seo-content";
import { projectPhotos } from "@/data/projects";
import { createPageMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seoPages.home.title,
  description: seoPages.home.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd()} />
      <HomeHero />
      <HomeServicesStrip />

      <section className="container-site py-14 lg:py-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            Lucrări montaj climatizare Timiș
          </h2>
          <Link
            href="/lucrari"
            className="inline-block py-1 text-sm font-medium text-cool hover:underline"
          >
            Galerie completă
          </Link>
        </div>
        <WorksSlideshow photos={projectPhotos} autoplayMs={7500} eagerFirst={false} />
      </section>

      <section className="container-site border-t border-border py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,14rem)_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Întrebări frecvente
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-soft">
              Montaj aer condiționat în Timișoara și județ — răspunsuri scurte. Pentru
              cazul tău, folosește numărul din header.
            </p>
          </div>
          <FaqList items={faqItems} />
        </div>
      </section>

      <HomeContactStrip />
    </>
  );
}
