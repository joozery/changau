import { SITE } from "@/lib/site";
import { Icon } from "./icon";

export function TopStrip() {
  return <div className="top-strip"><div className="container top-strip-inner"><span>ดูแลแอร์บ้าน ให้ทุกวันเย็นสบาย</span><span className="top-strip-right">ให้บริการ{SITE.areaShort} <Icon name="pin" size={15}/></span></div></div>;
}
