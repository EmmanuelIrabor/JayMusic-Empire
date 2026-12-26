"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect } from "react";
import { navItems, site } from "@/lib/site";

type MobileMenuProps = { open: boolean; pathname: string; onClose: () => void };

export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onClose);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onClose);
    };
  }, [open, lenis, onClose]);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      data-lenis-prevent
      className={`fixed inset-x-0 top-0 z-20 flex h-dvh flex-col overflow-y-auto bg-bg px-6 transition-transform duration-500 ease-in-out lg:hidden ${open ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="flex items-center justify-between border-b border-line py-4">
        <span className="label">Menu</span>
        <button type="button" className="btn btn-secondary btn-sm btn-icon" aria-label="Close menu" onClick={onClose}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile" className="list flex-1 !border-t-0">
        {navItems.map(({ index, label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className="list-item list-item-interactive py-4"
            onClick={onClose}
          >
            <span className="label">{index}</span>
            <span className="type-headline-lg font-[family-name:var(--font-syne)] uppercase text-action">{label}</span>
          </Link>
        ))}
      </nav>
      <p className="label py-6 !normal-case">{site.handle}</p>
    </div>
  );
}
