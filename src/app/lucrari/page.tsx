import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { WorksSlideshow } from "@/components/works-slideshow";
import { clientTypes } from "@/data/areas";
import { seoPages } from "@/data/seo-content";
import { projectPhotos } from "@/data/projects";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seoPages.lucrari.title,
  description: seoPages.lucrari.description,
  path: "/lucrari",
  keywords: ["galerie montaj AC Timișoara", "lucrări climatizare Timiș"],
});

export default function LucrariPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Lucrări", path: "/lucrari" },
        ])}
      />
      <div className="container-site pb-8 pt-8 sm:pt-10 lg:pb-10 lg:pt-12">
        <h1 className="font-display mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">
          Lucrări montaj aer condiționat
        </h1>
        <WorksSlideshow photos={projectPhotos} autoplayMs={8000} />
      </div>

      <section className="border-t border-border bg-bg-elevated">
        <div className="container-site max-w-3xl py-14">
          <h2 className="font-display text-2xl font-semibold">Proiecte din Timiș</h2>
          <p className="mt-3 text-text-soft leading-relaxed">
            Montaje exterioare pe clădiri publice și comerciale, unități interioare în
            săli de clasă și birouri. Dacă vrei același tip de execuție,{" "}
            <Link href="/contact" className="font-medium text-cool hover:underline">
              contactează-ne
            </Link>
            .
          </p>
          <ul className="mt-8 space-y-4">
            {clientTypes.map((item) => (
              <li key={item.title} className="border-l-2 border-accent pl-4 text-sm">
                <span className="font-semibold text-text">{item.title}</span>
                <span className="text-text-soft"> — {item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
