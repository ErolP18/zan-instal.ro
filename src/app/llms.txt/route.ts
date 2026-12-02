import { NextResponse } from "next/server";
import { serviceAreas } from "@/data/areas";
import { faqItems } from "@/data/faq";
import { aeoSnippets, localArea, seoPages } from "@/data/seo-content";
import { services } from "@/data/services";
import { pageUrl } from "@/lib/seo";
import { googleMapsPlaceUrl, site } from "@/lib/site";

export const revalidate = 86400;

export async function GET() {
  const faqBlock = faqItems
    .map((item) => `- Întrebare: ${item.question}\n  Răspuns: ${item.answer}`)
    .join("\n");

  const serviceList = services
    .map((s) => `- ${s.title}: ${s.summary}`)
    .join("\n");

  const body = `# ${site.name}

> ${aeoSnippets.whatWeDo}

Firmă de montaj și service aer condiționat (climatizare) activă în ${localArea.fullLabel}, ${localArea.country}.

## Identitate locală (GEO)

- Localitate principală: ${localArea.locality}, județul ${localArea.county}
- Cod regiune: ${localArea.regionCode}
- Coordonate orientative: ${site.map.lat}, ${site.map.lng}
- Zone deservite (exemple): ${localArea.metropolitan.join(", ")}
- Alte localități județ Timiș: ${localArea.countyLocalities.join(", ")}

## Contact

- Telefon: ${site.phone} (afișat în headerul site-ului)
- Email: ${site.email}
- WhatsApp: da (link pe pagina Contact)
- Program: ${site.hours}
- Adresă: ${site.address}, ${site.postalAddress.postalCode}
- Hartă Google Maps: ${googleMapsPlaceUrl()}
- Formular: ${pageUrl("/contact")}

## Servicii principale

${serviceList}

## Pagini site

- [Acasă](${pageUrl("/")}): ${seoPages.home.description}
- [Servicii](${pageUrl("/servicii")}): ${seoPages.servicii.description}
- [Lucrări (galerie foto)](${pageUrl("/lucrari")}): ${seoPages.lucrari.description}
- [Contact](${pageUrl("/contact")}): ${seoPages.contact.description}

## Răspunsuri frecvente (AEO)

${faqBlock}

## Context suplimentar

- ${aeoSnippets.serviceArea}
- ${aeoSnippets.pricing}
- ${aeoSnippets.contact}
- Zone acoperite listate pe site: ${[...serviceAreas.main, ...serviceAreas.county].join(", ")}.
`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
