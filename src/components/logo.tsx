import Image from "next/image";

/**
 * variant="wordmark" = โลโก้ใหม่ "องศา | ช่างอู๋ เซอร์วิสแอร์บ้าน" (ใช้ที่ navbar)
 * variant="classic"  = โลโก้เดิม (ใช้ที่ footer)
 */
export function Logo({ className = "", priority = false, variant = "classic" }: { className?: string; priority?: boolean; variant?: "classic" | "wordmark" | "emblem" }) {
  return (
    <a className="brand" href="#home" aria-label="องศา ช่างอู๋ เซอร์วิสแอร์บ้าน กลับหน้าแรก">
      {variant === "emblem"
        ? <Image className={"logo-emblem " + className} src="/logo/newlogo-nav.jpg" alt="โลโก้องศา ช่างอู๋ เซอร์วิสแอร์บ้าน" width={720} height={480} priority={priority} />
        : variant === "wordmark"
        ? <Image className={"logo-wordmark " + className} src="/logo/logo-nav.png" alt="โลโก้องศา ช่างอู๋ เซอร์วิสแอร์บ้าน" width={1785} height={339} priority={priority} />
        : <span className={"logo-frame " + className}><Image src="/logo/logo.png" alt="โลโก้ช่างอู๋ เซอร์วิสแอร์บ้าน" width={1536} height={1024} priority={priority} /></span>}
    </a>
  );
}
