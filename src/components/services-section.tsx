"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { reveal, lift } from "./anim";
import { Icon } from "./icon";
import { ServiceImage } from "./service-image";
import { services } from "./data";
import { useService } from "./service-context";

export function ServicesSection() {
  const { setService } = useService();
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdge = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    updateEdge();
    window.addEventListener("resize", updateEdge);
    return () => window.removeEventListener("resize", updateEdge);
  }, [updateEdge]);

  function slide(dir: 1 | -1) {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>(".service-card");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  }

  return <section className="section services-section" id="services"><div className="container">
    <motion.div className="section-heading" {...reveal()}><div><span className="section-kicker">OUR SERVICES  บริการของเรา</span><h2>ดูแลแอร์บ้าน <em>ครบทุกเรื่องที่ต้องการ</em></h2></div><p>ตั้งแต่การล้างแอร์ทั่วไป ไปจนถึงตรวจเช็ก ซ่อม และติดตั้ง เลือกบริการที่ตรงกับปัญหาของบ้านคุณ</p>
    <div className="service-controls" aria-label="เลื่อนดูบริการ">
      <button type="button" className="service-arrow prev" aria-label="บริการก่อนหน้า" disabled={edge.start} onClick={() => slide(-1)}><Icon name="arrow" size={18}/></button>
      <button type="button" className="service-arrow next" aria-label="บริการถัดไป" disabled={edge.end} onClick={() => slide(1)}><Icon name="arrow" size={18}/></button>
    </div></motion.div>
    <div className="service-grid" ref={track} onScroll={updateEdge}>{services.map((item) => <motion.a href="#contact" className="service-card" key={item.number} onClick={() => setService(item.title)} whileHover={lift}>
      <div className="service-media">
        <ServiceImage src={item.image} alt={"ภาพประกอบบริการ" + item.title} icon={item.icon}/>
        <span className="service-image-note">ภาพประกอบ</span>
        <span className="service-number">{item.number} / 0{services.length}</span>
        <div className="service-title"><span className="service-icon"><Icon name={item.icon} size={18}/></span><h3>{item.title}</h3></div>
      </div>
      <div className="service-body">
        <p>{item.description}</p>
        <div className="service-foot">
          <div className="service-price multi">
            <span className="price-head">ราคาเริ่มต้น</span>
            {(item.prices ?? (item.price ? [{ label: "ค่าบริการ" + item.title, price: item.price, note: item.priceNote }] : null))?.map((p) => (
              <div className="price-row" key={p.label}>
                <span className="price-label">{p.label}</span>
                <span className="price-value"><strong>{p.price}</strong><small>บาท</small></span>
                {p.note && <em>{p.note}</em>}
              </div>
            )) ?? (
              <div className="price-row">
                <span className="price-label">ค่าบริการ{item.title}</span>
                <span className="price-value"><strong className="muted">ตามอาการ</strong></span>
                <em className="soft">ประเมินราคาตามหน้างาน</em>
              </div>
            )}
            {!item.brandLogos && <div className="price-foot"><Icon name="check" size={13}/> ราคาจริงขึ้นอยู่กับหน้างาน</div>}
            {item.brandLogos && <div className="service-brands"><small>แบรนด์</small>{item.brandLogos.map((b) => <span key={b.name} className={"brand-chip" + (b.dark ? " dark" : "")}><Image src={b.logo} alt={"โลโก้ " + b.name} width={96} height={24} unoptimized/></span>)}</div>}
          </div>
          <span className="service-cta">สอบถามบริการ <Icon name="arrow" size={16}/></span>
        </div>
      </div>
    </motion.a>)}</div>
  </div></section>;
}
