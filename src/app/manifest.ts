import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "ช่างอู๋แอร์",
    description: `ล้างแอร์ ซ่อมแอร์ ติดตั้งแอร์ ใน${SITE.areaText}`,
    lang: "th",
    start_url: "/",
    display: "standalone",
    background_color: "#e7f2fe",
    theme_color: "#117bb7",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }, { src: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  };
}
