import { services } from "@/components/data";
import { faqs } from "./faq";
import { SITE, SITE_URL } from "./site";

const numeric = (p?: string) => (p ? Number(p.replace(/,/g, "")) : undefined);

/** Schema.org (JSON-LD) สำหรับ Google และ AI search: ธุรกิจท้องถิ่น + เว็บไซต์ + FAQ */
export function buildSchema() {
  const offers = services.flatMap((s) => {
    const prices = s.prices ?? (s.price ? [{ label: s.title, price: s.price }] : []);
    if (prices.length === 0) {
      return [{ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.description } }];
    }
    return prices.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: prices.length > 1 ? `${s.title} (${p.label})` : s.title, description: s.description },
      priceSpecification: { "@type": "PriceSpecification", minPrice: numeric(p.price), priceCurrency: "THB" },
    }));
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HVACBusiness", "LocalBusiness"],
        "@id": `${SITE_URL}/#business`,
        name: SITE.name,
        alternateName: SITE.alternateNames,
        url: SITE_URL,
        logo: `${SITE_URL}/logo/logo-nav.png`,
        image: `${SITE_URL}/opengraph-image.jpg`,
        description: `บริการล้างแอร์ ซ่อมแอร์ ติดตั้งแอร์ ย้ายแอร์ จำหน่ายแอร์ใหม่และมือสอง และติดตั้งกล้องวงจรปิด ใน${SITE.areaText}`,
        telephone: SITE.phoneIntl,
        priceRange: "฿500 - ฿15,500+",
        address: { "@type": "PostalAddress", addressRegion: SITE.province, addressCountry: "TH" },
        areaServed: [
          ...SITE.cities.map((c) => ({ "@type": "City", name: c })),
          { "@type": "AdministrativeArea", name: `จังหวัด${SITE.province}` },
          { "@type": "AdministrativeArea", name: `${SITE.region} ประเทศไทย` },
        ],
        availableLanguage: "th",
        sameAs: SITE.sameAs,
        contactPoint: { "@type": "ContactPoint", telephone: SITE.phoneIntl, contactType: "customer service", availableLanguage: "th", areaServed: "TH" },
        hasOfferCatalog: { "@type": "OfferCatalog", name: "บริการและราคาเริ่มต้น", itemListElement: offers },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.name,
        inLanguage: "th-TH",
        publisher: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        inLanguage: "th-TH",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}
