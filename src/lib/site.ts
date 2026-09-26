export const site = {
  name: "ZAN Instal",
  legalName: "ZAN Instal SRL",
  domain: "zan-instal.ro",
  url: "https://zan-instal.ro",
  tagline:
    "Montaj și service aer condiționat pentru locuințe, birouri și clădiri publice.",
  description:
    "Montaj și service aer condiționat în Timișoara și județul Timiș: aparate split, sisteme multi-unitate, școli și birouri. Deviz scris, garanție la manoperă.",
  phone: "0741 949 886",
  phoneHref: "tel:+40741949886",
  email: "zaninstalsrl@gmail.com",
  emailHref: "mailto:zaninstalsrl@gmail.com",
  whatsapp: "40741949886",
  address: "Strada Principală, Bulgaruș, județul Timiș",
  hours: "Luni–Vineri, 08:00–18:00",
  founded: "2018",
  postalAddress: {
    street: "Strada Principală",
    locality: "Bulgaruș",
    postalCode: "307241",
    county: "Timiș",
    country: "RO",
  },
  map: {
    label: "ZAN Instal SRL — Strada Principală, Bulgaruș",
    /** CID Google Maps (din listing-ul firmei — link stabil, fără parametri de sesiune) */
    googleCid: "5027055968612242531",
    lat: 45.7109,
    lng: 21.4094,
    embedZoom: 16,
  },
} as const;

/** Link curat către firma pe Google Maps (navigare / indicații). */
export function googleMapsPlaceUrl(): string {
  return `https://www.google.com/maps?cid=${site.map.googleCid}`;
}

/** Link alternativ (căutare), dacă CID nu se deschide pe un device. */
export function googleMapsSearchUrl(): string {
  const query = `${site.legalName}, ${site.postalAddress.street}, ${site.postalAddress.postalCode} ${site.postalAddress.locality}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Embed iframe — coordonate + nume (fără URL-uri copiate din app cu g_ep / skid). */
export function googleMapsEmbedUrl(): string {
  const { lat, lng, embedZoom } = site.map;
  const label = `${site.legalName}, ${site.postalAddress.street}, ${site.postalAddress.locality}`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(label)}@${lat},${lng}&hl=ro&z=${embedZoom}&output=embed`;
}

export const nav = [
  { href: "/servicii", label: "Servicii" },
  { href: "/lucrari", label: "Lucrări" },
  { href: "/contact", label: "Contact" },
] as const;
