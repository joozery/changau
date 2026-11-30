import type { IconName } from "./icon";

export type Category = "ล้างแอร์" | "ติดตั้งแอร์" | "ซ่อมแอร์";

export type Work = {
  id: string;
  category: Category;
  title: string;
  text: string;
  /** ไม่ใส่ก็ได้ เช่น "บางนา กรุงเทพฯ" */
  location?: string;
  /** รูปแรกใช้เป็นหน้าปก วางไฟล์ที่ public/portfolio/<id>/1.jpg, 2.jpg ... */
  images: { src: string; caption: string }[];
};

export const categoryIcon: Record<Category, IconName> = {
  "ล้างแอร์": "spark",
  "ติดตั้งแอร์": "wind",
  "ซ่อมแอร์": "tool",
};

const photos = (id: string, captions: string[]) =>
  captions.map((caption, i) => ({ src: `/portfolio/${id}/${i + 1}.jpg`, caption }));

/** เพิ่มโปรเจคใหม่ได้ไม่จำกัด แค่เพิ่มรายการในอาร์เรย์นี้ */
export const works: Work[] = [
  { id: "wash-01", category: "ล้างแอร์", title: "ล้างแอร์แบบฝังฝ้า (คาสเซ็ท)", text: "ถอดล้างทำความสะอาดแอร์ฝังฝ้า ทั้งตัวเครื่องและแผงฝาครอบ", images: photos("wash-01", [
    "เปิดฝาตรวจสภาพภายในตัวเครื่อง",
    "ช่างทำความสะอาดภายในตัวเครื่อง",
    "ช่างกำลังดูแลทำความสะอาดเครื่อง",
    "ล้างแผงฝาครอบด้านนอก",
  ]) },
  { id: "install-01", category: "ติดตั้งแอร์", title: "ติดตั้งแอร์ติดผนัง", text: "ติดตั้งแอร์พร้อมคอยล์ร้อน เดินท่อน้ำยาและสายไฟเรียบร้อย", images: photos("install-01", [
    "แอร์ติดผนังติดตั้งเสร็จเรียบร้อย",
    "ช่างกำลังติดตั้งหน้างาน",
    "ติดตั้งคอยล์ร้อนพร้อมเดินท่อน้ำยา",
    "จุดวางคอยล์ร้อนและเดินสายไฟ",
  ]) },
  { id: "wash-02", category: "ล้างแอร์", title: "ล้างแอร์ Mitsubishi Electric", text: "ถอดล้างทั้งคอยล์ร้อนและคอยล์เย็น ตรวจสภาพชิ้นส่วนภายใน", images: photos("wash-02", [
    "ถอดฝาครอบคอยล์ร้อนเพื่อล้างทำความสะอาด",
    "ตรวจสภาพคอมเพรสเซอร์และพัดลมคอยล์ร้อน",
    "ถอดชิ้นส่วนคอยล์เย็นออกล้างทีละชิ้น",
  ]) },
];
