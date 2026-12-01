import Image from "next/image";
import { socials } from "@/components/social-data";
import { SITE } from "@/lib/site";

/** หน้า "เว็บไซต์ยังไม่พร้อมใช้งาน" — แสดงแทนหน้าเว็บหลักจนกว่าจะตั้ง SITE_LAUNCHED=true */
export function ComingSoon() {
  const links = socials.filter((s) => s.href);
  return (
    <main className="cs">
      <div className="cs-glow" aria-hidden />
      <section className="cs-card">
        <Image className="cs-logo" src="/logo/newlogo-nav.jpg" alt={`โลโก้${SITE.name}`} width={720} height={480} priority />
        <span className="cs-badge"><i aria-hidden />กำลังปรับปรุงเว็บไซต์</span>
        <h1>เว็บไซต์ยังไม่พร้อมใช้งาน<br /><span>เปิดให้บริการเร็ว ๆ นี้</span></h1>
        <p>
          ขณะนี้เรากำลังเตรียมเว็บไซต์ใหม่ของ {SITE.shortName} ให้พร้อมที่สุด
          ระหว่างนี้ยังรับงานล้างแอร์ ซ่อมแอร์ ติดตั้งแอร์ และย้ายแอร์ ใน{SITE.areaText} ตามปกติ
        </p>
        {SITE.phone && (
          <a className="cs-call" href={`tel:${SITE.phone}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
            โทร {SITE.phoneDisplay}
          </a>
        )}
        {links.length > 0 && (
          <div className="cs-social">
            {links.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <Image src={s.logo} alt="" width={22} height={22} />
                <span>{s.name}</span>
              </a>
            ))}
          </div>
        )}
      </section>
      <footer className="cs-foot">© {SITE.name}</footer>
    </main>
  );
}
