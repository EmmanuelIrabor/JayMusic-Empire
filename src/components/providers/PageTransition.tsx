"use client";

import { animate } from "motion";
import { TransitionRouter } from "next-transition-router";
import { useRef } from "react";
import { site } from "@/lib/site";

export function PageTransition({ children }: Readonly<{ children: React.ReactNode }>) {
  const curtain = useRef<HTMLDivElement>(null);

  const slide = (from: string, to: string, next: () => void) => {
    const element = curtain.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      next();
      return;
    }
    const controls = animate(element, { y: [from, to] }, { duration: 0.6, ease: [0.76, 0, 0.24, 1] });
    controls.then(next);
    return () => controls.stop();
  };

  return (
    <TransitionRouter auto leave={(next) => slide("100%", "0%", next)} enter={(next) => slide("0%", "-100%", next)}>
      {children}
      <div ref={curtain} aria-hidden style={{ transform: "translateY(100%)" }} className="fixed inset-0 z-50 grid place-items-center border-y border-line bg-panel">
        <span className="type-headline-md uppercase text-action">{site.name}</span>
      </div>
    </TransitionRouter>
  );
}
