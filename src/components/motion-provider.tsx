"use client";

import { MotionConfig } from "motion/react";

/** ผู้ใช้ที่ตั้งค่า "ลดการเคลื่อนไหว" ในระบบ จะไม่เห็น animation การเลื่อน/ขยับ */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
