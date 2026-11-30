import Image from "next/image";
import * as motion from "motion/react-client";
import { Icon } from "./icon";
import { PHONE, PHONE_DISPLAY, socials } from "./social-data";

export function FloatingSocial() {
  return <nav className="floating-social" aria-label="ช่องทางติดต่อ">
    {socials.map((s, i) => {
      const external = s.href !== "";
      return <motion.a key={s.name} href={external ? s.href : "#contact"} aria-label={s.label}
        initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 1 + i * 0.1 }} whileHover={{ x: -3, scale: 1.06 }}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <Image src={s.logo} alt="" width={26} height={26} unoptimized/>
        <span className="tip">{s.label}</span>
      </motion.a>;
    })}
    {PHONE && <motion.a className="call" href={"tel:" + PHONE} aria-label="โทรหาช่างอู๋" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 1.3 }} whileHover={{ x: -3, scale: 1.06 }}><Icon name="phone" size={22}/><span className="tip">โทร {PHONE_DISPLAY}</span></motion.a>}
  </nav>;
}
