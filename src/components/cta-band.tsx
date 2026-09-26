import Link from "next/link";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="container-site pb-20 pt-4">
      <div className="relative overflow-hidden rounded-3xl bg-cool px-6 py-10 text-white sm:px-10 sm:py-12">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10"
          aria-hidden
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Ai nevoie de montaj în Timiș?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/80 sm:text-base">
              Spune-ne camerele, etajul și localitatea. Revenim cu o vizită sau cu
              întrebări scurte — fără presiune.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-cool hover:bg-cool-soft"
            >
              Formular contact
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/35 px-5 py-3 text-center text-sm font-semibold hover:bg-white/10"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
