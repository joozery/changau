/**
 * ลิงก์ช่องทางติดต่อของร้าน — ใส่ URL จริงที่นี่
 * ถ้าเว้น href เป็น "" ปุ่มจะพาไปที่ฟอร์มติดต่อในหน้าเว็บ (#contact) แทน
 * ไอคอนจาก thesvg.org (ไฟล์อยู่ที่ public/social/)
 */
export const socials = [
  { name: "LINE", label: "แอดไลน์", logo: "/social/line.svg", href: "https://line.me/ti/p/NVy101MC-T" },        // เช่น https://line.me/ti/p/~ไอดีไลน์
  { name: "Facebook", label: "Facebook เพจ", logo: "/social/facebook.svg", href: "https://www.facebook.com/Teerapong5558" }, // เช่น https://www.facebook.com/ชื่อเพจ
  { name: "TikTok", label: "TikTok", logo: "/social/tiktok.svg", href: "https://www.tiktok.com/@au.service.air" },
  { name: "Messenger", label: "ทักแชท Messenger", logo: "/social/messenger.svg", href: "" }, // เช่น https://m.me/ชื่อเพจ
];

/** เบอร์โทรร้าน (เว้นว่างไว้ = ไม่แสดงปุ่มโทร) */
export const PHONE = "0986754633";
export const PHONE_DISPLAY = PHONE.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
