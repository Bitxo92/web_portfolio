import { m } from "motion/react";

/*
 * Hamburger that folds into a close cross (after Animate UI's "menu" icon): the top and bottom
 * lines swing on a spring around their right ends, the middle line fades out.
 */
const MotionSvg = m.svg;
const MotionLine = m.line;

const SPRING = { type: "spring", stiffness: 200, damping: 20 };
const FADE = { ease: "easeInOut", duration: 0.2 };

const top = {
  closed: { rotate: 0, x: 0, y: 0, transition: SPRING },
  open: { rotate: -45, x: -2.35, y: 0.35, transition: SPRING },
};
const middle = {
  closed: { opacity: 1, transition: FADE },
  open: { opacity: 0, transition: FADE },
};
const bottom = {
  closed: { rotate: 0, x: 0, y: 0, transition: SPRING },
  open: { rotate: 45, x: -2.35, y: -0.35, transition: SPRING },
};

export function MenuIcon({ open, className }) {
  return (
    <MotionSvg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial={false}
      animate={open ? "open" : "closed"}
    >
      {/* originX/Y pin each swing to the line's right end (top-right / bottom-right of its box) */}
      <MotionLine x1={4} y1={6} x2={20} y2={6} variants={top} style={{ originX: 1, originY: 0 }} />
      <MotionLine x1={4} y1={12} x2={20} y2={12} variants={middle} />
      <MotionLine x1={4} y1={18} x2={20} y2={18} variants={bottom} style={{ originX: 1, originY: 1 }} />
    </MotionSvg>
  );
}
