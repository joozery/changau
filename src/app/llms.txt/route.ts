import { brands, salesPrices, services } from "@/components/data";
import { faqs } from "@/lib/faq";
import { SITE, SITE_URL } from "@/lib/site";

/** สรุปข้อมูลธุรกิจให้ AI อ่านง่าย (llms.txt) */
export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> บริการช่างแอร์บ้านและกล้องวงจรปิด ใน${SITE.areaText} ล้างแอร์ ซ่อมแอร์ ติดตั้งแอร์ ย้ายแอร์ จำหน่ายแอร์ใหม่และมือสอง`,
    "",
    `- เว็บไซต์: ${SITE_URL}`,
    `- โทร: ${SITE.phoneDisplay}`,
    `- พื้นที่ให้บริการ: ${SITE.areaText}`,
    "",
    "## บริการและราคาเริ่มต้น (บาท)",
    ...services.flatMap((s) => {
      if (s.prices) return s.prices.map((p) => `- ${s.title} (${p.label}): เริ่มต้น ${p.price}${p.note ? ` — ${p.note}` : ""}`);
      return [`- ${s.title}: ${s.price ? `เริ่มต้น ${s.price}${s.priceNote ? ` — ${s.priceNote}` : ""}` : "ราคาตามอาการ"}`];
    }),
    ...salesPrices.map((p) => `- จำหน่าย${p.label}: เริ่มต้น ${p.price}`),
    "",
    `## แบรนด์แอร์ที่จำหน่าย`,
    brands.map((b) => b.name).join(", "),
    "",
    "## คำถามที่พบบ่อย",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
