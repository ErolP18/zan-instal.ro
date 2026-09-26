import Link from "next/link";
import type { Service } from "@/data/services";

type ServiceCardsProps = {
  items: Service[];
  showLink?: boolean;
};

export function ServiceCards({ items, showLink }: ServiceCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((service) => (
        <article
          key={service.id}
          id={service.id}
          className="group surface flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow)]"
        >
          <div className="mb-4 h-1 w-10 rounded-full bg-accent transition group-hover:w-14" />
          <h3 className="font-display text-xl font-semibold">{service.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-text-soft">
            {service.summary}
          </p>
          <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm text-text-soft">
            {service.details.slice(0, 2).map((d) => (
              <li key={d} className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  —
                </span>
                {d}
              </li>
            ))}
          </ul>
        </article>
      ))}
      {showLink ? (
        <div className="flex items-end sm:col-span-2">
          <Link href="/servicii" className="text-sm font-medium text-cool hover:underline">
            Vezi toate detaliile →
          </Link>
        </div>
      ) : null}
    </div>
  );
}
