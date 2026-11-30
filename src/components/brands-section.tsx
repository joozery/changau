"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { reveal } from "./anim";
import { Icon } from "./icon";
import { SALES_SERVICE, brands, salesPrices } from "./data";
import { useService } from "./service-context";

const stockPhotos = [
  { src: "/stock/1.jpg", alt: "แอร์ AUX พร้อมส่งจากสต๊อก" },
  { src: "/stock/2.jpg", alt: "แอร์ AUX ส่งถึงหน้างาน" },
  { src: "/stock/3.jpg", alt: "แอร์ Eminent ในสต๊อก" },
];

export function BrandsSection() {
  const { setService } = useService();
  const [paused, setPaused] = useState(false);
  return <section className="brand-section" id="brands"><div className="container">
    <motion.div className="brand-intro" {...reveal()}>
      <div><span className="section-kicker">AIR CONDITIONER BRANDS  แบรนด์ที่จำหน่าย</span><h2>เลือกแอร์ที่ใช่ <em>พร้อมคนดูแลที่เข้าใจ</em></h2></div>
      <p>ช่างอู๋ เซอร์วิสแอร์บ้าน ให้คำแนะนำเรื่องเครื่องปรับอากาศและการติดตั้ง เพื่อช่วยเลือกให้เหมาะกับพื้นที่และการใช้งานของคุณ</p>
    </motion.div>
    <motion.div className="brand-panel" {...reveal(0.1)}>
      <div className="brand-sales">
        <div className="brand-sales-top"><span className="brand-sales-icon"><Icon name="snow" size={22}/></span><div><small>เครื่องปรับอากาศสำหรับบ้านคุณ</small><h3>{SALES_SERVICE}</h3></div></div>
        <p>ช่วยเลือกเครื่องและวางแผนการติดตั้งให้เข้ากับขนาดห้องและการใช้งาน</p>
        <div className="brand-prices">{salesPrices.map((p) => <div key={p.label}><small>{p.label}</small><span>เริ่มต้น <strong>{p.price}</strong> บาท</span></div>)}</div>
        <a href="#contact" onClick={() => setService(SALES_SERVICE)}>ปรึกษาเรื่องเลือกแอร์ <Icon name="arrow" size={16}/></a>
      </div>
      <div className="brand-logos">
        <div className="brand-logos-head"><span className="brand-pill"><Icon name="shield" size={15}/> ตัวแทนจัดจำหน่าย</span><button className="brand-slide-toggle" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "เริ่มเลื่อนโลโก้แบรนด์" : "หยุดเลื่อนโลโก้แบรนด์"}>{paused ? "▶ เล่นต่อ" : "Ⅱ หยุดเลื่อน"}</button></div>
        <div className="brand-logo-grid" aria-label="แบรนด์เครื่องปรับอากาศที่จำหน่าย">
          <div className={"brand-logo-track" + (paused ? " is-paused" : "")}>
            <div className="brand-logo-set">{brands.map((b, i) => <motion.div className="brand-logo-slot" key={b.name} {...reveal(0.15 + i * 0.06, 12)}><Image src={b.logo} alt={"โลโก้ " + b.name} width={160} height={56} unoptimized/></motion.div>)}</div>
            <div className="brand-logo-set" aria-hidden="true">{brands.map((b) => <div className="brand-logo-slot" key={b.name}><Image src={b.logo} alt="" width={160} height={56} unoptimized/></div>)}</div>
          </div>
        </div>
      </div>
    </motion.div>
    <motion.div className="stock-strip" {...reveal(0.1)}>
      <div className="stock-head"><span className="brand-pill"><Icon name="check" size={15}/> สินค้าพร้อมส่ง</span><p>เครื่องปรับอากาศในสต๊อกจริงของร้าน มีให้เลือกทั้งแบรนด์ AUX, Eminent และอื่น ๆ</p></div>
      <div className="stock-grid">{stockPhotos.map((p) => <figure key={p.src}><Image src={p.src} alt={p.alt} width={700} height={520} unoptimized/><figcaption>{p.alt}</figcaption></figure>)}</div>
    </motion.div>
  </div></section>;
}
