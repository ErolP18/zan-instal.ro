export const site = {
  name: "ZAN Instal",
  legalName: "ZAN Instal",
  domain: "zan-instal.ro",
  url: "https://zan-instal.ro",
  tagline:
    "Montaj și service aer condiționat pentru locuințe, birouri și clădiri publice.",
  description:
    "Montaj și service aer condiționat în Timișoara și județul Timiș: aparate split, sisteme multi-unitate, școli și birouri. Deviz scris, garanție la manoperă.",
  phone: "+40 7XX XXX XXX",
  phoneHref: "tel:+40700000000",
  email: "contact@zan-instal.ro",
  emailHref: "mailto:contact@zan-instal.ro",
  whatsapp: "40700000000",
  address: "Timișoara și județul Timiș",
  hours: "Luni–Vineri, 08:00–18:00",
  founded: "2018",
  map: {
    /** Actualizează când ai adresă sediu / punct de lucru */
    label: "Timișoara, județul Timiș",
    lat: 45.7489,
    lng: 21.2087,
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Timi%C8%99oara%2C+Rom%C3%A2nia",
    /** bbox OSM: vest, sud, est, nord */
    embedBbox: "20.85,45.66,21.38,45.82",
  },
} as const;

export const nav = [
  { href: "/servicii", label: "Servicii" },
  { href: "/lucrari", label: "Lucrări" },
  { href: "/contact", label: "Contact" },
] as const;
