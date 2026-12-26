"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, site } from "@/lib/site";

export function SiteFooter() {
  const pathname = usePathname();
  const current = navItems.findIndex((item) => item.href === pathname);
  const next = navItems[(current + 1) % navItems.length];

  return (
    <footer className="flex items-center justify-between gap-4 border-t border-line px-6 py-4 lg:px-8">
      <p className="label hidden lg:block">{site.cities.join(" · ")}</p>
      <Link href={next.href} className="label order-last !text-action lg:order-none">
        Next: <span className="hidden lg:inline">{next.index} </span>{next.label} <span className="nudge">→</span>
      </Link>
      <p className="label !normal-case">
        {site.handle}<span className="hidden lg:inline"> · © {site.year}</span>
      </p>
    </footer>
  );
}
