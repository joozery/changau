import type { Metadata, Viewport } from "next";
import "./globals.css";
import { buildSchema } from "@/lib/schema";
import { SITE, SITE_URL } from "@/lib/site";
import { services } from "@/components/data";

const price = (t: string) => services.find((s) => s.title === t)?.price;
const title = `${SITE.name} หาดใหญ่ ${SITE.province} | ล้างแอร์ ซ่อมแอร์ ติดตั้งแอร์ ย้ายแอร์`;
const description = `ช่างแอร์หาดใหญ่ ${SITE.province} และ${SITE.region} ล้างแอร์เริ่ม ${price("ล้างแอร์")} บาท ติดตั้งแอร์เริ่ม ${price("ติดตั้งแอร์")} บาท ย้ายแอร์ ซ่อมแอร์ จำหน่ายแอร์ใหม่-มือสอง และติดตั้งกล้องวงจรปิด โทร ${SITE.phoneDisplay}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${SITE.shortName}` },
  description,
  applicationName: SITE.name,
  keywords: [
    "ช่างแอร์สงขลา", "ล้างแอร์สงขลา", "ซ่อมแอร์สงขลา", "ติดตั้งแอร์สงขลา", "ย้ายแอร์สงขลา",
    "จำหน่ายแอร์สงขลา", "แอร์มือสองสงขลา", "กล้องวงจรปิดสงขลา", "ช่างแอร์ภาคใต้",
    "ช่างแอร์หาดใหญ่", "ล้างแอร์หาดใหญ่", "ซ่อมแอร์หาดใหญ่", "ติดตั้งแอร์หาดใหญ่", "ย้ายแอร์หาดใหญ่",
    "จำหน่ายแอร์หาดใหญ่", "แอร์มือสองหาดใหญ่", "กล้องวงจรปิดหาดใหญ่", "ช่างแอร์หาดใหญ่ สงขลา",
    "องศา", "ช่างอู๋ เซอร์วิสแอร์บ้าน",
  ],
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  // รหัสยืนยันความเป็นเจ้าของเว็บกับ Google Search Console (ตั้งในตัวแปร NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION)
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", locale: "th_TH", url: "/", siteName: SITE.name, title, description },
  twitter: { card: "summary_large_image", title, description },
  // สัญญาณพื้นที่ (Local SEO) — สงขลา ประเทศไทย
  other: { "geo.region": "TH-90", "geo.placename": "หาดใหญ่, สงขลา", "geo.country": "TH" },
};

export const viewport: Viewport = { themeColor: "#117bb7", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="th"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema()).replace(/</g, "\\u003c") }} />
    {children}
  </body></html>;
}
