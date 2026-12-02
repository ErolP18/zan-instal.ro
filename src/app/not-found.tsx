import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pagina nu a fost găsită",
  description: "Pagina căutată nu există pe zan-instal.ro.",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-site max-w-3xl pb-20 pt-12 lg:pt-16">
      <p className="text-sm font-medium text-accent">Eroare 404</p>
      <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
        Pagina nu a fost găsită
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-text-soft">
        Adresa nu există sau a fost mutată. Poți continua de pe una dintre paginile de mai jos.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex rounded-full bg-text px-6 py-3 text-sm font-semibold text-bg-elevated transition hover:bg-cool"
        >
          Prima pagină
        </Link>
        <Link
          href="/servicii"
          className="inline-flex rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-bg-elevated"
        >
          Servicii
        </Link>
        <Link
          href="/contact"
          className="inline-flex rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-bg-elevated"
        >
          Contact
        </Link>
      </div>
    </section>
  );
}
