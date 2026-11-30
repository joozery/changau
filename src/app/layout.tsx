import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ช่างอู๋ เซอร์วิสแอร์บ้าน | ดูแลแอร์บ้านให้เย็นสบาย",
  description: "บริการล้างแอร์ ซ่อมแอร์ ติดตั้งแอร์ และดูแลแอร์บ้าน โดยช่างอู๋ เซอร์วิสแอร์บ้าน",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="th"><body>{children}</body></html>;
}
