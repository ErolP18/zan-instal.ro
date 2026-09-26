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
    placeQuery: "Zan Instal SRL, Strada Principala, 307241 Bulgăruș",
    googleMapsUrl:
      "https://www.google.com/maps?q=Zan+Instal+SRL,+Strada+Principala,+307241+Bulg%C4%83ru%C8%99&ftid=0x47451b30d2781647:0x45c3b0c4db23d463&entry=gps",
    lat: 45.7109,
    lng: 21.4094,
    embedZoom: 16,
  },
} as const;

export const nav = [
  { href: "/servicii", label: "Servicii" },
  { href: "/lucrari", label: "Lucrări" },
  { href: "/contact", label: "Contact" },
] as const;
