import Link from "next/link";
import { quickLinks } from "@/lib/site";

export function QuickLinks() {
  return (
    <ul className="hidden grid-cols-2 gap-px border border-line bg-line lg:grid">
      {quickLinks.map(({ eyebrow, title, href }) => (
        <li key={eyebrow} className="bg-bg">
          <Link href={href} className="block p-4">
            <span className="label block">{eyebrow}</span>
            <span className="type-title-md uppercase text-action">{title} <span className="nudge">→</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
