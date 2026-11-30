"use client";

import { useState } from "react";
import { Icon } from "./icon";
import { Logo } from "./logo";

const navLinks = [
  { href: "#home", label: "หน้าแรก" },
  { href: "#services", label: "บริการ" },
  { href: "#brands", label: "แบรนด์ที่จำหน่าย" },
  { href: "#portfolio", label: "ผลงาน" },
  { href: "#why-us", label: "เกี่ยวกับเรา" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header"><div className="container header-inner">
    <Logo variant="wordmark" priority />
    <nav className={"nav " + (menuOpen ? "nav-open" : "")} aria-label="เมนูหลัก">
      {navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>)}
    </nav>
    <a className="header-cta" href="#contact">นัดหมายบริการ <Icon name="arrow" size={18}/></a>
    <button className="menu-button" type="button" aria-label={menuOpen ? "ปิดเมนู" : "เปิดเมนู"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"}/></button>
  </div></header>;
}
