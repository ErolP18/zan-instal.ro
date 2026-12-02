import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-elevated">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-semibold">ZAN Instal</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-soft">
            {site.description}
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-text">Pagini</p>
          <ul className="mt-2 space-y-1 text-sm text-text-soft">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1 hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-text">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={site.emailHref} className="inline-block py-1 text-text-soft hover:text-accent">
                {site.email}
              </a>
            </li>
            <li className="text-text-soft">{site.address}</li>
            <li className="text-text-soft">{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-text-soft sm:flex-row sm:justify-between">
          <p>
            © {year} {site.legalName}
          </p>
          <p>Montaj aer condiționat · Timișoara & județul Timiș</p>
        </div>
      </div>
    </footer>
  );
}
