import Link from "next/link";
import { site } from "@/lib/site";

export function SiteMapSection() {
  const { lat, lng, embedBbox, label, googleMapsUrl } = site.map;
  const embedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    embedBbox,
  )}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <section className="border-t border-border bg-bg-elevated" aria-labelledby="map-heading">
      <div className="container-site py-10 lg:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="map-heading"
              className="font-display text-xl font-semibold tracking-tight text-text"
            >
              Zona de lucru
            </h2>
            <p className="mt-2 max-w-lg text-sm text-text-soft">
              Deplasări în {site.address}. Harta e orientativă — pentru vizită stabilim
              adresa exactă la telefon.
            </p>
            <p className="mt-2 text-sm font-medium text-text">{label}</p>
          </div>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-sm font-semibold text-cool hover:underline"
          >
            Deschide în Google Maps
          </a>
        </div>
      </div>

      <div className="relative w-full px-2 sm:px-4 lg:px-6">
        <div className="relative left-1/2 w-[calc(100vw-1rem)] max-w-[100rem] -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-[#e8e6e2] sm:w-[calc(100vw-2rem)] sm:rounded-2xl lg:w-[calc(100vw-3rem)]">
          <iframe
            title={`Hartă — ${label}`}
            src={embedSrc}
            className="block h-[min(56vh,24rem)] w-full sm:h-[min(50vh,28rem)] lg:h-[min(45vh,22rem)] xl:h-[32rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <p className="container-site pb-10 pt-4 text-center text-xs text-text-soft lg:pb-12">
        <Link href="/contact" className="hover:text-cool hover:underline">
          Contact & ofertă
        </Link>
      </p>
    </section>
  );
}
