import { PHONE, PHONE_DISPLAY, socials } from "@/components/social-data";

/**
 * URL จริงของเว็บ — ตั้งค่า NEXT_PUBLIC_SITE_URL ในตอน deploy (เช่น https://ชื่อโดเมน.com)
 * ถ้าไม่ตั้ง จะใช้โดเมน production ของ Vercel ให้อัตโนมัติ หรือ localhost ตอนพัฒนา
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")).replace(/\/$/, "");

export const SITE = {
  name: "องศา ช่างอู๋ เซอร์วิสแอร์บ้าน",
  shortName: "ช่างอู๋ เซอร์วิสแอร์บ้าน",
  alternateNames: ["องศา", "ช่างอู๋ เซอร์วิสแอร์บ้าน", "Chang Au Air Service"],
  phone: PHONE,
  phoneDisplay: PHONE_DISPLAY,
  phoneIntl: "+66" + PHONE.replace(/^0/, ""),
  /** พื้นที่ให้บริการหลัก */
  province: "สงขลา",
  region: "ภาคใต้",
  cities: ["หาดใหญ่", "สงขลา"],
  areaShort: "หาดใหญ่ สงขลา และภาคใต้",
  areaText: "หาดใหญ่ จังหวัดสงขลา และพื้นที่ภาคใต้",
  sameAs: socials.map((s) => s.href).filter(Boolean),
};
