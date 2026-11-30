import type { IconName } from "./icon";

export const SALES_SERVICE = "จำหน่ายเครื่องปรับอากาศ";
export const USED_SERVICE = "แอร์มือสอง";

/** ราคาเริ่มต้นของเครื่องปรับอากาศที่จำหน่าย (หน่วย: บาท) */
export const salesPrices = [
  { label: "แอร์ใหม่", price: "11,000" },
  { label: "แอร์มือสอง", price: "6,500" },
];

export const services: { icon: IconName; number: string; title: string; description: string; image: string; price?: string; priceNote?: string; prices?: { label: string; price: string; note?: string }[]; extra?: string; brandLogos?: { name: string; logo: string; dark?: boolean }[] }[] = [
  { icon: "spark", number: "01", title: "ล้างแอร์", description: "ทำความสะอาดแอร์บ้าน ลดฝุ่นและกลิ่นอับ ให้ลมเย็นไหลเวียนสบายขึ้น", image: "/services/wash.png", price: "500" },
  { icon: "tool", number: "02", title: "ซ่อมแอร์", description: "ตรวจเช็กอาการแอร์ไม่เย็น น้ำหยด เสียงดัง และหาสาเหตุก่อนลงมือซ่อม", image: "/services/repair.png" },
  { icon: "wind", number: "03", title: "ติดตั้งแอร์", description: "ช่วยดูตำแหน่งติดตั้งและเดินระบบให้เหมาะกับพื้นที่ใช้งานในบ้าน", image: "/services/install.png", price: "2,900", priceNote: "ไม่รวมอุปกรณ์" },
  { icon: "pin", number: "04", title: "ย้ายแอร์", description: "ถอดย้ายแอร์เครื่องเดิมไปติดตั้งตำแหน่งใหม่ พร้อมตรวจเช็กระบบก่อนใช้งาน", image: "/services/move.png", price: "3,500" },
  { icon: "shield", number: "05", title: "ดูแลรายปี", description: "วางแผนตรวจเช็กและทำความสะอาดตามรอบ เพื่อให้แอร์พร้อมใช้งาน", image: "/services/maintenance.png" },
  { icon: "camera", number: "06", title: "กล้องวงจรปิด", description: "ติดตั้งระบบกล้องวงจรปิดสำหรับบ้านและร้านค้า ทั้งแบบ Wi-Fi ไร้สายและแบบเดินสาย", image: "/services/cctv.png", prices: [{ label: "กล้อง Wi-Fi ไร้สาย", price: "3,500" }, { label: "กล้องเดินสาย + เครื่องบันทึก", price: "15,500", note: "เดินสายไม่เกิน 100 เมตร" }], brandLogos: [{ name: "Imou", logo: "/brands/imou.png", dark: true }, { name: "Dahua", logo: "/brands/dahua.svg" }] },
];

export const brands = [
  { name: "Daikin", logo: "/brands/daikin.svg" },
  { name: "Mitsubishi Electric", logo: "/brands/mitsubishi-electric.svg" },
  { name: "Carrier", logo: "/brands/carrier.svg" },
  { name: "Samsung", logo: "/brands/samsung.svg" },
  { name: "LG", logo: "/brands/lg.svg" },
  { name: "Eminent", logo: "/brands/eminent.png" },
  { name: "Haier", logo: "/brands/haier.svg" },
  { name: "AUX", logo: "/brands/aux.svg" },
  { name: "Midea", logo: "/brands/midea.svg" },
  { name: "TCL", logo: "/brands/tcl.svg" },
];
