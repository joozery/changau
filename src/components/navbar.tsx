"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Flex, IconButton, Text } from "@radix-ui/themes";
import { DropdownMenu } from "radix-ui";
import { NavigationMenu } from "radix-ui";

const links = [
  { href: "/", label: "หน้าแรก" },
  { href: "/services", label: "บริการ" },
  { href: "/about", label: "เกี่ยวกับเรา" },
  { href: "/contact", label: "ติดต่อ" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--gray-a5)] bg-[var(--color-background)]/80 backdrop-blur">
      <Flex align="center" justify="between" className="mx-auto h-12 max-w-6xl px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-md text-sm bg-[var(--accent-9)] font-bold text-white">C</span>
          <Text size="3" weight="bold">Changau</Text>
        </Link>

        {/* Desktop */}
        <NavigationMenu.Root className="hidden md:block">
          <NavigationMenu.List className="flex items-center gap-1">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <NavigationMenu.Item key={l.href}>
                  <NavigationMenu.Link asChild active={active}>
                    <Link
                      href={l.href}
                      className="rounded-md px-2.5 py-1 text-[13px] text-[var(--gray-11)] transition-colors hover:bg-[var(--gray-a3)] data-[active]:bg-[var(--accent-a3)] data-[active]:font-medium data-[active]:text-[var(--accent-11)]"
                    >
                      {l.label}
                    </Link>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              );
            })}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <Flex align="center" gap="3">
          <Button size="1" className="hidden md:inline-flex" asChild>
            <Link href="/login">เข้าสู่ระบบ</Link>
          </Button>

          {/* Mobile */}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <IconButton size="1" variant="ghost" color="gray" className="md:!hidden" aria-label="เมนู">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M3 5h14M3 10h14M3 15h14" />
                </svg>
              </IconButton>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content align="end" sideOffset={8} className="z-50 min-w-40 rounded-lg border border-[var(--gray-a5)] bg-[var(--color-panel-solid)] p-1 shadow-lg">
                {links.map((l) => (
                  <DropdownMenu.Item key={l.href} asChild>
                    <Link href={l.href} className="block rounded-md px-2.5 py-1.5 text-[13px] outline-none data-[highlighted]:bg-[var(--accent-a3)]">
                      {l.label}
                    </Link>
                  </DropdownMenu.Item>
                ))}
                <DropdownMenu.Separator className="my-1 h-px bg-[var(--gray-a5)]" />
                <DropdownMenu.Item asChild>
                  <Link href="/login" className="block rounded-md px-2.5 py-1.5 text-[13px] font-medium text-[var(--accent-11)] outline-none data-[highlighted]:bg-[var(--accent-a3)]">
                    เข้าสู่ระบบ
                  </Link>
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </Flex>
      </Flex>
    </header>
  );
}
