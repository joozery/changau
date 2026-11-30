import * as motion from "motion/react-client";
import { reveal, lift } from "./anim";
import { Icon, type IconName } from "./icon";

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "spark", title: "แจ้งอาการ", text: "บอกบริการที่ต้องการ หรือเล่าอาการแอร์ที่พบ" },
  { icon: "clock", title: "คุยรายละเอียด", text: "พูดคุยข้อมูลหน้างานและช่วงเวลาที่สะดวก" },
  { icon: "snow", title: "เข้าดูแลแอร์", text: "ตรวจเช็กและดำเนินงานตามรายละเอียดที่ตกลงกัน" },
];

export function StepsSection() {
  return <section className="section steps-section" id="steps"><div className="container">
    <motion.div className="section-heading" {...reveal()}><div><span className="section-kicker">HOW IT WORKS <span>✦</span> ขั้นตอนบริการ</span><h2>เริ่มง่าย ๆ ใน <em>3 ขั้นตอน</em></h2></div><p>จากปัญหาแอร์กวนใจ สู่การดูแลที่ตรงจุด</p></motion.div>
    <div className="steps-grid">{steps.map((s, i) => <motion.div className="step" key={s.title} {...reveal(0.08 + i * 0.1)} whileHover={lift}>
      <div className="step-head"><span className="step-num">STEP 0{i + 1}</span><span className="step-line"/><span className="step-icon"><Icon name={s.icon} size={20}/></span></div>
      <h3>{s.title}</h3><p>{s.text}</p>
    </motion.div>)}</div>
  </div></section>;
}
