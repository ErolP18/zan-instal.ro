import { serviceAreas } from "@/data/areas";

/** Cuvinte cheie locale — folosite în meta keywords (secondary signal). */
export const timisoaraKeywords = [
  "montaj aer condiționat Timișoara",
  "instalare climatizare Timișoara",
  "montaj aparat aer condiționat Timiș",
  "service aer condiționat Timișoara",
  "montaj split Timișoara",
  "climatizare Lugoj",
  "instalator AC județul Timiș",
  "montaj unitate exterioară Timișoara",
  "aer condiționat apartament Timișoara",
  "montaj climatizare școală birou Timiș",
] as const;

export const localArea = {
  locality: "Timișoara",
  county: "Timiș",
  regionCode: "RO-TM",
  country: "România",
  countryCode: "RO",
  postalCode: "300001",
  fullLabel: "Timișoara, județul Timiș",
  metropolitan: [...serviceAreas.main],
  countyLocalities: [...serviceAreas.county],
} as const;

/** Răspunsuri scurte pentru motoare AI / featured snippets. */
export const aeoSnippets = {
  whatWeDo:
    "ZAN Instal montează și întreține aparate de aer condiționat (split, multi-split) în Timișoara și județul Timiș: apartamente, birouri, școli și clădiri publice.",
  serviceArea: `Deplasări în Timișoara, Lugoj și localități din județul Timiș, inclusiv ${serviceAreas.county.slice(0, 4).join(", ")} și împrejurimi.`,
  contact:
    "Contact: telefon în headerul site-ului, formular pe pagina Contact, WhatsApp pentru poze și detalii rapide.",
  pricing:
    "Oferim deviz scris înainte de montaj (manoperă, materiale, accesorii). Prețul depinde de traseu, etaj și număr de aparate.",
} as const;

export const seoPages = {
  home: {
    title: "Montaj aer condiționat Timișoara | Climatizare județul Timiș",
    description:
      "Montaj și service aer condiționat în Timișoara și județul Timiș. Split, multi-split, școli și birouri. Deviz clar, garanție manoperă. Contact și ofertă.",
  },
  servicii: {
    title: "Servicii montaj climatizare Timișoara",
    description:
      "Montaj split, sisteme multi-unitate, service sezonier și deviz — Timișoara, Lugoj și tot județul Timiș.",
  },
  lucrari: {
    title: "Lucrări montaj climatizare — galerie Timiș",
    description:
      "Fotografii reale de montaj aer condiționat: fațade, școli, unități interioare. Proiecte din Timișoara și județul Timiș.",
  },
  contact: {
    title: "Contact montaj aer condiționat Timișoara",
    description:
      "Cere ofertă pentru montaj climatizare în Timișoara și județul Timiș. Formular, email, WhatsApp.",
  },
} as const;
