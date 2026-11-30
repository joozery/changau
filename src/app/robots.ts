import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // อนุญาตทุกบอท รวมถึงบอท AI (GPTBot, ClaudeBot, PerplexityBot ฯลฯ) เพื่อให้ถูกอ้างอิงในคำตอบ AI
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
