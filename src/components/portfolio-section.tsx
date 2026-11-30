"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { reveal } from "./anim";
import { Icon } from "./icon";
import { PortfolioGallery } from "./portfolio-gallery";
import { ServiceImage } from "./service-image";
import { categoryIcon, works, type Category } from "./portfolio-data";

const PAGE = 6;
const categories = Array.from(new Set(works.map((w) => w.category))) as Category[];

export function PortfolioSection() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [visible, setVisible] = useState(PAGE);
  const [activeId, setActiveId] = useState<string | null>(null);

  const filtered = useMemo(() => works.filter((w) => filter === "all" || w.category === filter), [filter]);
  const shown = filtered.slice(0, visible);
  const active = works.find((w) => w.id === activeId) ?? null;

  function pick(next: Category | "all") {
    setFilter(next);
    setVisible(PAGE);
  }

  return <section className="section portfolio-section" id="portfolio"><div className="container">
    <motion.div className="section-heading" {...reveal()}><div><span className="section-kicker">OUR WORK <span>✦</span> ผลงานของเรา</span><h2>งานที่ดูแล <em>ใส่ใจในทุกรายละเอียด</em></h2></div><p>รวมผลงานจริงจากหน้างาน กดที่โปรเจคเพื่อดูรูปทั้งหมดในแกลเลอรี</p></motion.div>

    <motion.div className="portfolio-filters" {...reveal(0.06, 14)} role="tablist" aria-label="กรองผลงานตามประเภท">
      <button type="button" role="tab" aria-selected={filter === "all"} onClick={() => pick("all")}>ทั้งหมด <span>{works.length}</span></button>
      {categories.map((c) => <button type="button" role="tab" key={c} aria-selected={filter === c} onClick={() => pick(c)}>{c} <span>{works.filter((w) => w.category === c).length}</span></button>)}
    </motion.div>

    <div className="portfolio-grid">
      <AnimatePresence mode="popLayout" initial={false}>{shown.map((w) => <motion.button layout type="button" className="portfolio-card" key={w.id} onClick={() => setActiveId(w.id)} aria-haspopup="dialog" aria-label={"ดูแกลเลอรี " + w.title}
        initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.3 }}>
        <ServiceImage src={w.images[0].src} alt={w.title} icon={categoryIcon[w.category]}/>
        <span className="portfolio-tag">{w.category}</span>
        <span className="portfolio-count"><Icon name="image" size={13}/> {w.images.length} รูป</span>
        <span className="portfolio-meta"><strong className="portfolio-title">{w.title}</strong><span className="portfolio-text">{w.location ? w.location + " · " : ""}{w.text}</span></span>
      </motion.button>)}</AnimatePresence>
    </div>

    {visible < filtered.length && <div className="portfolio-more"><button type="button" onClick={() => setVisible((v) => v + PAGE)}>ดูผลงานเพิ่มเติม ({filtered.length - visible}) <Icon name="arrow" size={16}/></button></div>}

    <PortfolioGallery work={active} onClose={() => setActiveId(null)} />
  </div></section>;
}
