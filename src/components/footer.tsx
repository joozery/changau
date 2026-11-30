"use client";

import { motion } from "motion/react";
import { reveal } from "./anim";
import { SITE } from "@/lib/site";
import { Icon } from "./icon";
import { Logo } from "./logo";
import { SALES_SERVICE, services } from "./data";
import { PHONE, PHONE_DISPLAY } from "./social-data";
import { useService } from "./service-context";

export function Footer() {
  const { setService } = useService();
  return <footer className="footer">
    <motion.div className="container footer-main" {...reveal(0, 14)}>
      <div className="footer-about">
        <Logo variant="wordmark" className="footer-logo" />
        <p>เรื่องแอร์ที่บ้าน ให้ช่างอู๋ดูแล<br/>เพื่อทุกวันที่เย็นสบายของคุณ</p>
        {PHONE && <a className="footer-phone" href={"tel:" + PHONE}><Icon name="phone" size={18}/> โทร {PHONE_DISPLAY}</a>}
        <span className="footer-area"><Icon name="pin" size={16}/> ให้บริการ{SITE.areaShort}</span>
        <a className="footer-inline-link" href="#contact">เล่าอาการแอร์ให้เราฟัง <Icon name="arrow" size={17}/></a>
      </div>
      <div className="footer-column">
        <h3>สำรวจเว็บไซต์</h3>
        <nav aria-label="ลิงก์ท้ายเว็บไซต์"><a href="#home">หน้าแรก</a><a href="#services">บริการของเรา</a><a href="#brands">แบรนด์ที่จำหน่าย</a><a href="#portfolio">ผลงานของเรา</a></nav>
      </div>
      <div className="footer-column">
        <h3>บริการของเรา</h3>
        <nav aria-label="บริการท้ายเว็บไซต์">{services.map((item) => <a key={item.title} href="#contact" onClick={() => setService(item.title)}>{item.title}</a>)}<a href="#contact" onClick={() => setService(SALES_SERVICE)}>จำหน่ายแอร์</a></nav>
      </div>
      <div className="footer-card">
        <span className="footer-card-icon"><Icon name="snow" size={25}/></span>
        <strong>พร้อมดูแลแอร์<br/>ให้บ้านคุณเย็นสบาย</strong>
        <p>แจ้งบริการที่สนใจและรายละเอียดหน้างาน เพื่อเริ่มพูดคุยกัน</p>
        <a href="#contact">เตรียมข้อความแจ้งงาน <Icon name="arrow" size={18}/></a>
      </div>
    </motion.div>
    <div className="footer-bottom"><div className="container footer-bottom-inner"><span>© ช่างอู๋ เซอร์วิสแอร์บ้าน</span><span>ดูแลแอร์บ้านด้วยความใส่ใจ</span><a href="#home">กลับขึ้นด้านบน ↑</a></div></div>
  </footer>;
}
