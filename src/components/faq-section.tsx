import * as motion from "motion/react-client";
import { reveal } from "./anim";
import { faqs } from "@/lib/faq";

/** คำถามที่พบบ่อย — ข้อมูลชุดเดียวกับ FAQPage Schema ใน layout (ช่วย SEO และ AEO) */
export function FaqSection() {
  return <section className="section faq-section" id="faq"><div className="container">
    <motion.div className="section-heading" {...reveal()}><div><span className="section-kicker">FAQ  คำถามที่พบบ่อย</span><h2>ช่างแอร์หาดใหญ่ สงขลา <em>ตอบทุกคำถามที่ลูกค้าถาม</em></h2></div><p>ราคาเริ่มต้น พื้นที่ให้บริการ และวิธีติดต่อ สรุปไว้ในที่เดียว</p></motion.div>
    <div className="faq-list">
      {faqs.map((f, i) => <motion.details className="faq-item" key={f.q} {...reveal(Math.min(i, 4) * 0.05, 14)}>
        <summary><span>{f.q}</span><i aria-hidden="true"/></summary>
        <p>{f.a}</p>
      </motion.details>)}
    </div>
  </div></section>;
}
