import Image from "next/image";

export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <a className="brand" href="#home" aria-label="ช่างอู๋ เซอร์วิสแอร์บ้าน กลับหน้าแรก">
      <span className={"logo-frame " + className}><Image src="/logo/logo.png" alt="โลโก้ช่างอู๋ เซอร์วิสแอร์บ้าน" width={1536} height={1024} priority={priority} /></span>
    </a>
  );
}
