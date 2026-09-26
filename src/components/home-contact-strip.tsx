import Link from "next/link";
import { site } from "@/lib/site";

export function HomeContactStrip() {
  return (
    <section className="border-t border-border bg-cool-soft">
      <div className="container-site flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-xl font-semibold text-text">
            Proiect în Timiș?
          </p>
          <p className="mt-1 max-w-md text-sm text-text-soft">
            Sună sau scrie pe WhatsApp — răspundem când ieșim de pe șantier.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-paper px-5 py-2.5 text-sm font-semibold hover:border-cool/40"
          >
            WhatsApp
          </a>
          <Link
            href="/contact"
            className="rounded-full border border-border bg-paper px-5 py-2.5 text-sm font-semibold hover:border-cool/40"
          >
            Formular contact
          </Link>
        </div>
      </div>
    </section>
  );
}
