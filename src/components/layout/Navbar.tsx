"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MobileMenu } from "./MobileMenu";
import { navItems, site } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between border-b border-line bg-bg px-6 lg:px-8">
      <Link href="/home" className="type-title-md py-4 font-[family-name:var(--font-syne)] uppercase text-action lg:py-6">
        {site.name}
      </Link>
      <button
        type="button"
        className="btn btn-secondary btn-sm btn-icon lg:!hidden"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
      <nav aria-label="Primary" className="hidden gap-6 lg:flex">
        {navItems.map(({ index, label, href }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className="link-nav py-1">
            <span className="hidden xl:inline">{index} · </span>{label}
          </Link>
        ))}
      </nav>
      <Link href="/releases" aria-label={`Play ${site.nowSpinning.title}`} className="btn btn-secondary btn-sm !hidden lg:!inline-flex hidden opacity-0">
        ▷ {site.nowSpinning.title}
      </Link>
      <MobileMenu open={open} pathname={pathname} onClose={() => setOpen(false)} />
    </header>
  );
}
