import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { seoPages } from "@/data/seo-content";
import { site } from "@/lib/site";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

const quoteChecklist = [
  "Localitatea și tipul clădirii (bloc, casă, birou, școală) — Timișoara, Lugoj, etc.",
  "Număr camere / suprafață aproximativă (mp)",
  "Etaj și acces pentru unitatea exterioară (balcon, fațadă, curte)",
  "Dacă ai deja aparat cumpărat (marcă, model) sau vrei recomandare",
  "Poze pe WhatsApp cu peretele interior și locul pentru condensator",
];

export const metadata: Metadata = createPageMetadata({
  title: seoPages.contact.title,
  description: seoPages.contact.description,
  path: "/contact",
  keywords: ["ofertă montaj aer condiționat Timișoara", "contact instalator AC Timiș"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageIntro
        title="Contact montaj climatizare"
        description="Numărul de telefon e în header. WhatsApp și formularul de mai jos — pentru ofertă în Timișoara și județul Timiș."
      />
      <div className="container-site grid gap-10 pb-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <div className="surface p-6 sm:p-8">
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="font-medium text-text-soft">Email</dt>
                <dd className="mt-1">
                  <a href={site.emailHref} className="inline-block py-1 hover:text-accent">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-text-soft">Program</dt>
                <dd className="mt-1">{site.hours}</dd>
              </div>
              <div>
                <dt className="font-medium text-text-soft">Adresă</dt>
                <dd className="mt-1">{site.address}</dd>
              </div>
              <div>
                <dt className="font-medium text-text-soft">Zonă deservită</dt>
                <dd className="mt-1">Timișoara și județul Timiș</dd>
              </div>
            </dl>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:bg-bg"
            >
              Scrie pe WhatsApp
            </a>
          </div>

          <div className="surface p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold">Ce ne ajută la ofertă</h2>
            <ul className="mt-4 space-y-2 text-sm text-text-soft">
              {quoteChecklist.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-accent">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ContactForm />
      </div>

      <p className="container-site pb-20 text-sm text-text-soft">
        Urgențe în sezonul cald: folosește telefonul din header. Intervenim după
        programare, cu prioritate pentru clienții cu service sau montaj făcut de noi.
      </p>
    </>
  );
}
