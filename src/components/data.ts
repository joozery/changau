import type { IconName } from "./icon";

export const SALES_SERVICE = "จำหน่ายเครื่องปรับอากาศ";

export const services: { icon: IconName; number: string; title: string; description: string; image: string }[] = [
  { icon: "spark", number: "01", title: "ล้างแอร์", description: "ทำความสะอาดแอร์บ้าน ลดฝุ่นและกลิ่นอับ ให้ลมเย็นไหลเวียนสบายขึ้น", image: "/services/wash.png" },
  { icon: "tool", number: "02", title: "ซ่อมแอร์", description: "ตรวจเช็กอาการแอร์ไม่เย็น น้ำหยด เสียงดัง และหาสาเหตุก่อนลงมือซ่อม", image: "/services/repair.png" },
  { icon: "wind", number: "03", title: "ติดตั้งแอร์", description: "ช่วยดูตำแหน่งติดตั้งและเดินระบบให้เหมาะกับพื้นที่ใช้งานในบ้าน", image: "/services/install.png" },
  { icon: "shield", number: "04", title: "ดูแลรายปี", description: "วางแผนตรวจเช็กและทำความสะอาดตามรอบ เพื่อให้แอร์พร้อมใช้งาน", image: "/services/maintenance.png" },
];

export const brands = [
  { name: "Daikin", logo: "/brands/daikin.svg" },
  { name: "Mitsubishi Electric", logo: "/brands/mitsubishi-electric.svg" },
  { name: "Carrier", logo: "/brands/carrier.svg" },
  { name: "Samsung", logo: "/brands/samsung.svg" },
  { name: "LG", logo: "/brands/lg.svg" },
];
