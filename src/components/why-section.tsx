import * as motion from "motion/react-client";
import { reveal, lift } from "./anim";
import { Icon } from "./icon";

const benefits = [
  { title: "เริ่มจากปัญหาของคุณ", text: "รับฟังอาการและช่วยเลือกแนวทางดูแลที่เหมาะสม" },
  { title: "สื่อสารเข้าใจง่าย", text: "อธิบายงานและรายละเอียดก่อนลงมือทำ" },
  { title: "ใส่ใจพื้นที่ในบ้าน", text: "ทำงานอย่างเป็นระเบียบและคำนึงถึงพื้นที่ใช้งาน" },
];

export function WhySection() {
  return <section className="why-section" id="why-us"><div className="container">
    <motion.div className="why-intro-row" {...reveal()}>
      <div><span className="section-kicker">WHY CHANG AU  ทำไมต้องช่างอู๋</span><h2>เพราะความเย็นสบาย <em>เริ่มจากความใส่ใจ</em></h2></div>
      <div><p className="why-intro">เราเชื่อว่างานแอร์ที่ดีเริ่มจากการฟังปัญหา ตรวจดูหน้างาน และอธิบายให้เข้าใจก่อนทำ เพื่อให้คุณตัดสินใจได้สบายใจ</p><a href="#contact" className="text-link">เล่าอาการแอร์ให้เราฟัง <Icon name="arrow" size={17}/></a></div>
    </motion.div>
    <div className="why-grid">
      <motion.div className="why-feature" {...reveal(0.05)}>
        <span className="why-feature-icon"><Icon name="snow" size={28}/></span>
        <span className="why-feature-text">A LITTLE CARE<br/>GOES A LONG WAY</span>
        <div className="why-badge"><Icon name="check" size={18}/><span>อุ่นใจทุกครั้ง <strong>ที่ให้เราดูแล</strong></span></div>
      </motion.div>
      <div className="why-list">{benefits.map((b, i) => <motion.div className="why-item" key={b.title} {...reveal(0.1 + i * 0.08)} whileHover={lift}>
        <div className="why-item-top"><span><Icon name="check" size={16}/></span><span className="why-item-num">0{i + 1}</span></div>
        <strong>{b.title}</strong><p>{b.text}</p>
      </motion.div>)}</div>
    </div>
  </div></section>;
}
