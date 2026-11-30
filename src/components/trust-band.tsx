import * as motion from "motion/react-client";
import { reveal } from "./anim";
import { Icon, type IconName } from "./icon";

const items: { icon: IconName; label: string }[] = [
  { icon: "snow", label: "เย็นสบายทุกวัน" },
  { icon: "tool", label: "ดูแลตรงอาการ" },
  { icon: "shield", label: "ใส่ใจทุกขั้นตอน" },
  { icon: "spark", label: "บ้านสะอาดน่าอยู่" },
];

export function TrustBand() {
  return <section className="trust-band" aria-label="จุดเด่นบริการ"><motion.div className="container trust-inner" {...reveal(0, 12)}>
    {items.map((it, i) => <FragmentItem key={it.label} item={it} divider={i > 0} />)}
  </motion.div></section>;
}

function FragmentItem({ item, divider }: { item: { icon: IconName; label: string }; divider: boolean }) {
  return <>{divider && <i/>}<div><Icon name={item.icon}/><span>{item.label}</span></div></>;
}
