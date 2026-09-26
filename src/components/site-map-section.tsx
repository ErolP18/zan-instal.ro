import Link from "next/link";
import { site } from "@/lib/site";

export function SiteMapSection() {
  const { placeQuery, label, googleMapsUrl, embedZoom } = site.map;
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(placeQuery)}&hl=ro&z=${embedZoom}&output=embed`;

  return (
    <section className="border-t border-border bg-bg-elevated" aria-labelledby="map-heading">
      <div className="container-site py-10 lg:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="map-heading"
              className="font-display text-xl font-semibold tracking-tight text-text"
            >
              Unde ne găsești
            </h2>
            <p className="mt-2 max-w-lg text-sm text-text-soft">
              {site.postalAddress.street}, {site.postalAddress.locality} — deplasări în
              Timișoara și județul Timiș.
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

      <div className="relative w-full border-y border-border bg-[#e8e6e2]">
        <iframe
          title={`Hartă — ${label}`}
          src={embedSrc}
          className="block h-[min(52vh,18rem)] w-full border-0 sm:h-80 lg:h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <p className="container-site pb-10 pt-4 text-center text-xs text-text-soft lg:pb-12">
        <Link href="/contact" className="hover:text-cool hover:underline">
          Contact & ofertă
        </Link>
      </p>
    </section>
  );
}
