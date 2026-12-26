"use client";

import { motion } from "motion/react";
import { useId } from "react";

type SubNavProps = { items: string[]; active: number; onSelect: (index: number) => void };

export function SubNav({ items, active, onSelect }: SubNavProps) {
  const id = useId();

  return (
    <div className="subnav">
      {items.map((item, index) => (
        <button key={item} type="button" className="subnav-tab" aria-pressed={index === active} onClick={() => onSelect(index)}>
          {index === active && <motion.span layoutId={id} className="absolute inset-0 bg-action" transition={{ duration: 0.28 }} />}
          <span className="relative">{item}</span>
        </button>
      ))}
    </div>
  );
}
