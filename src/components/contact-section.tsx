"use client";

import { FormEvent, useState } from "react";
import { motion } from "motion/react";
import { reveal } from "./anim";
import { Icon } from "./icon";
import { SALES_SERVICE, USED_SERVICE, services } from "./data";
import { useService } from "./service-context";

export function ContactSection() {
  const { service, setService } = useService();
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = ["สวัสดีครับ ช่างอู๋ เซอร์วิสแอร์บ้าน", "ชื่อ: " + name, "บริการที่สนใจ: " + service, "พื้นที่: " + area, "รายละเอียด: " + (details || "-")].join("\n");
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 4000);
    } catch {
      window.alert("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาลองอีกครั้ง");
    }
  }

  return <section className="contact-section" id="contact"><div className="container contact-grid"><motion.div className="contact-copy" {...reveal()}><span className="section-kicker">LET&apos;S TALK  ติดต่อช่างอู๋</span><h2>แอร์ที่บ้านมีปัญหา?<br/><em>เล่าให้เราฟังได้เลย</em></h2><p>กรอกข้อมูลเบื้องต้น แล้วคัดลอกข้อความเพื่อนำไปส่งผ่านช่องทางติดต่อที่คุณใช้สะดวก</p><div className="contact-note"><Icon name="pin" size={21}/><span>แจ้งพื้นที่หน้างาน เพื่อช่วยประเมินรายละเอียดได้ง่ายขึ้น</span></div></motion.div><motion.form className="contact-form" onSubmit={copyRequest} {...reveal(0.12)}><h3>เตรียมข้อความแจ้งงาน</h3><p>ใช้เวลาไม่นาน กรอกเท่าที่ทราบได้เลย</p><div className="form-row"><label>ชื่อของคุณ<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="ชื่อสำหรับติดต่อ"/></label><label>บริการที่สนใจ<select value={service} onChange={(e) => setService(e.target.value)}>{services.map((item) => <option key={item.title}>{item.title}</option>)}<option>{SALES_SERVICE}</option><option>{USED_SERVICE}</option></select></label></div><label>พื้นที่หน้างาน<input required value={area} onChange={(e) => setArea(e.target.value)} placeholder="เช่น เขต / อำเภอ / จังหวัด"/></label><label>รายละเอียดเพิ่มเติม<textarea rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="เช่น แอร์ไม่เย็น น้ำหยด หรือจำนวนเครื่อง"/></label><button className="button button-primary form-button" type="submit"><Icon name="copy" size={19}/>{copied ? "คัดลอกข้อความแล้ว" : "คัดลอกข้อความแจ้งงาน"}</button><span className="form-helper" role="status">{copied ? "นำข้อความไปส่งผ่านช่องทางติดต่อของช่างอู๋ได้เลย" : "แบบฟอร์มนี้ช่วยเตรียมข้อความ และยังไม่ได้ส่งข้อมูล"}</span></motion.form></div></section>;
}
