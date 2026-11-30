"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon, type IconName } from "./icon";

/** แสดงรูปบริการ ถ้ายังไม่มีไฟล์ใน /public/services จะแสดงพื้นหลังสำรองแทน */
export function ServiceImage({ src, alt, icon, className, placeholder = true }: { src: string; alt: string; icon: IconName; className?: string; placeholder?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return !placeholder ? null : <span className="service-placeholder"><Icon name={icon} size={46}/></span>;
  return <Image src={src} alt={alt} fill className={className} sizes="(max-width: 800px) 100vw, 640px" onError={() => setFailed(true)} />;
}
