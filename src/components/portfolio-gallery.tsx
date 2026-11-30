"use client";

import { useState } from "react";
import { Dialog } from "radix-ui";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "./icon";
import { ServiceImage } from "./service-image";
import { categoryIcon, type Work } from "./portfolio-data";

export function PortfolioGallery({ work, onClose }: { work: Work | null; onClose: () => void }) {
  return <Dialog.Root open={work !== null} onOpenChange={(o) => { if (!o) onClose(); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="gallery-overlay" />
      {/* key ทำให้เลือกรูปแรกใหม่ทุกครั้งที่เปิดงานอื่น */}
      {work && <GalleryBody key={work.id} work={work} />}
    </Dialog.Portal>
  </Dialog.Root>;
}

function GalleryBody({ work }: { work: Work }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const total = work.images.length;
  const go = (d: number) => { setDir(d); setIndex((i) => (i + d + total) % total); };
  const jump = (i: number) => { setDir(i > index ? 1 : -1); setIndex(i); };
  const current = work.images[index];

  return <Dialog.Content
    className="gallery-content"
    aria-describedby={undefined}
    onKeyDown={(e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }}
  >
    <div className="gallery-head">
      <div>
        <small>{work.category}{work.location ? " · " + work.location : ""}</small>
        <Dialog.Title asChild><h3>{work.title}</h3></Dialog.Title>
        <p>{work.text}</p>
      </div>
      <Dialog.Close className="gallery-close" aria-label="ปิดแกลเลอรี"><Icon name="close" size={16}/></Dialog.Close>
    </div>
    <div className="gallery-stage">
      <AnimatePresence initial={false} custom={dir}>
        <motion.div key={current.src} className="gallery-slide" custom={dir}
          variants={{ enter: (d: number) => ({ opacity: 0, x: d * 60 }), center: { opacity: 1, x: 0 }, exit: (d: number) => ({ opacity: 0, x: d * -60 }) }}
          initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
          <ServiceImage src={current.src} alt="" icon={categoryIcon[work.category]} className="gallery-bg" placeholder={false}/>
          <ServiceImage src={current.src} alt={current.caption} icon={categoryIcon[work.category]} className="gallery-fg"/>
        </motion.div>
      </AnimatePresence>
      {total > 1 && <>
        <button type="button" className="gallery-nav prev" aria-label="รูปก่อนหน้า" onClick={() => go(-1)}><Icon name="arrow" size={18}/></button>
        <button type="button" className="gallery-nav next" aria-label="รูปถัดไป" onClick={() => go(1)}><Icon name="arrow" size={18}/></button>
      </>}
      <div className="gallery-caption"><span>{current.caption}</span><span>{index + 1} / {total}</span></div>
    </div>
    <div className="gallery-thumbs">
      {work.images.map((img, i) => <button type="button" key={img.src} className="gallery-thumb" aria-current={i === index} aria-label={"รูปที่ " + (i + 1) + ": " + img.caption} onClick={() => jump(i)}>
        <ServiceImage src={img.src} alt="" icon={categoryIcon[work.category]}/>
      </button>)}
    </div>
  </Dialog.Content>;
}
