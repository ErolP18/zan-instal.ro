import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { montajIncludes, warrantyNotes, brandsNote } from "@/data/montaj-details";
import { seoPages } from "@/data/seo-content";
import { services } from "@/data/services";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: seoPages.servicii.title,
  description: seoPages.servicii.description,
  path: "/servicii",
  keywords: ["deviz montaj AC Timișoara", "service climatizare Timiș"],
});

export default function ServiciiPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Servicii", path: "/servicii" },
        ])}
      />
      <PageIntro
        eyebrow="Timișoara & județul Timiș"
        title="Servicii montaj climatizare"
        description="Montaj split, clădiri cu mai multe unități, service sezonier și deviz — pentru persoane fizice, birouri și instituții din Timiș."
      />
      <div className="container-site space-y-8 pb-12">
        {services.map((service) => (
          <article key={service.id} id={service.id} className="surface scroll-mt-24 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold">{service.title}</h2>
            <p className="mt-2 max-w-2xl text-text-soft">{service.summary}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {service.details.map((detail) => (
                <li
                  key={detail}
                  className="rounded-xl bg-bg px-4 py-3 text-sm text-text-soft"
                >
                  {detail}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section className="border-t border-border bg-cool-soft">
        <div className="container-site grid gap-8 py-14 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold">Inclus la montaj</h2>
            <ul className="mt-4 space-y-2 text-sm text-text-soft">
              {montajIncludes.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-accent">·</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold">Garanție</h2>
            <ul className="mt-4 space-y-2 text-sm text-text-soft">
              {warrantyNotes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-text-soft">{brandsNote}</p>
          </div>
        </div>
      </section>

      <p className="container-site pb-20 pt-8 text-center text-sm text-text-soft">
        Vrei preț orientativ?{" "}
        <Link href="/contact" className="font-medium text-cool hover:underline">
          Scrie-ne
        </Link>
        .
      </p>
    </>
  );
}
