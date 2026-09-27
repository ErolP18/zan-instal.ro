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
    googleFtid: "0x47451b30d2781647:0x45c3b0c4db23d463",
    /** Pin listing Google Maps (Bulgaruș). */
    lat: 45.9236132,
    lng: 20.8208982,
    /** Link place (fără g_ep — parametru de sesiune). */
    googlePlaceUrl:
      "https://www.google.com/maps/place/Zan+Instal+SRL/@45.9236132,20.8208982,16z/data=!4m6!3m5!1s0x47451b30d2781647:0x45c3b0c4db23d463!8m2!3d45.9236132!4d20.8208982!16s%2Fg%2F11zxwysxb9?entry=ttu",
    googleEmbedPb:
      "!1m18!1m12!1m3!1d5550.769125480907!2d20.8208982!3d45.9236132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47451b30d2781647%3A0x45c3b0c4db23d463!2sZan%20Instal%20SRL!5e0!3m2!1sro!2sro!4v1",
  },
} as const;

/** Link către ZAN Instal SRL, Bulgaruș pe Google Maps. */
export function googleMapsPlaceUrl(): string {
  return site.map.googlePlaceUrl;
}

/** Link alternativ (căutare), dacă CID nu se deschide pe un device. */
export function googleMapsSearchUrl(): string {
  const query = `${site.legalName}, ${site.postalAddress.street}, ${site.postalAddress.postalCode} ${site.postalAddress.locality}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Embed iframe — același loc ca listing-ul Google (ftid + pin). */
export function googleMapsEmbedUrl(): string {
  return `https://www.google.com/maps/embed?pb=${site.map.googleEmbedPb}`;
}

export const nav = [
  { href: "/servicii", label: "Servicii" },
  { href: "/lucrari", label: "Lucrări" },
  { href: "/contact", label: "Contact" },
] as const;
