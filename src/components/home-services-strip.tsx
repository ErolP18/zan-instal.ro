import Link from "next/link";
import { services } from "@/data/services";

export function HomeServicesStrip() {
  return (
    <section className="bg-bg-elevated">
      <div className="container-site py-14 lg:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="shrink-0 lg:w-56">
            <h2 className="font-display text-2xl font-semibold tracking-tight">Servicii</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-soft">
              Split, multi-unitate, service. Detalii complete pe pagina dedicată.
            </p>
            <Link
              href="/servicii"
              className="mt-4 inline-block py-1 text-sm font-semibold text-cool hover:underline"
            >
              Toate serviciile
            </Link>
          </div>

          <ul className="grid flex-1 gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.id} className="border-t border-border pt-5">
                <Link
                  href={`/servicii#${service.id}`}
                  className="inline-block py-0.5 font-display text-lg font-semibold text-text hover:text-accent"
                >
                  {service.title}
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-text-soft">
                  {service.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
