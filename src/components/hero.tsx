import * as motion from "motion/react-client";
import { enter } from "./anim";
import { SITE } from "@/lib/site";
import { Icon } from "./icon";

export function Hero() {
  return <section className="hero" id="home"><div className="container hero-grid">
    <div className="hero-copy"><motion.div className="eyebrow" {...enter(0)}><span className="eyebrow-line"/> HOME AIR SERVICE  ช่างแอร์บ้านที่คุณไว้ใจ</motion.div>
      <motion.h1 {...enter(0.08)}>เรื่องแอร์ที่บ้าน<br/><span>ให้ช่างอู๋ดูแล</span></motion.h1>
      <motion.p className="hero-lead" {...enter(0.16)}>แอร์ไม่เย็น ลมไม่แรง หรือถึงเวลาล้างแอร์? บอกอาการให้เรารู้ แล้วเริ่มดูแลความเย็นในบ้านอย่างตรงจุด</motion.p>
      <motion.div className="hero-actions" {...enter(0.24)}><a className="button button-primary" href="#contact">ปรึกษางานแอร์ <Icon name="arrow" size={20}/></a><a className="button button-text" href="#services">ดูบริการทั้งหมด <Icon name="arrow" size={18}/></a></motion.div>
      <motion.div className="hero-points" {...enter(0.32)}><span><Icon name="check" size={16}/> งานแอร์บ้านครบ</span><span><Icon name="check" size={16}/> คุยรายละเอียดก่อนเริ่มงาน</span><span><Icon name="pin" size={16}/> ให้บริการ{SITE.areaShort}</span></motion.div>
    </div>
    <motion.div className="hero-visual" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}><div className="hero-image" role="img" aria-label="ช่างกำลังดูแลเครื่องปรับอากาศในบ้าน"/><div className="hero-photo-shade"/><motion.div className="hero-floating" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }}><span className="floating-icon"><Icon name="snow" size={25}/></span><span><strong>บ้านเย็นสบาย</strong><small>เริ่มจากแอร์ที่ได้รับการดูแล</small></span></motion.div><div className="hero-vertical">CHANG AU · AIR SERVICE</div></motion.div>
  </div><div className="hero-bottom-line"/></section>;
}
