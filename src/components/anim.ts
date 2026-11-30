/** ค่า animation ที่ใช้ร่วมกัน (ใช้ได้ทั้ง server และ client component) */
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** เลื่อนขึ้น + จางเข้า เมื่อเลื่อนมาถึงในหน้าจอ (เล่นครั้งเดียว) */
export const reveal = (delay = 0, y = 22) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease, delay },
});

/** เล่นทันทีตอนโหลดหน้า (ใช้กับ hero) */
export const enter = (delay = 0, y = 18) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay },
});

/** ยกการ์ดขึ้นตอน hover (แทน CSS transform ซึ่งถูก motion เขียนทับ) */
export const lift = { y: -4, transition: { duration: 0.2 } };
