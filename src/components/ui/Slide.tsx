"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";

const variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 48 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -48 }),
};

export function Slide({ index, children }: Readonly<{ index: number; children: React.ReactNode }>) {
  const [[previous, direction], setState] = useState([index, 1]);
  if (index !== previous) setState([index, index > previous ? 1 : -1]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div key={index} custom={direction} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
