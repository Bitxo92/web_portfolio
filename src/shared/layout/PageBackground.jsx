import { cn } from "../lib/cn";

/**
 * The Neon Dusk night gradient behind the whole page (indigo → violet → indigo → base).
 * Clips on both axes so section glows can bleed into their neighbours without widening
 * or lengthening the page.
 */
export function PageBackground({ className, children }) {
  return (
    <div
      className={cn(
        "relative min-h-screen overflow-clip bg-bg-base bg-[linear-gradient(180deg,#0d0a2c_0%,#170b38_20%,#0b0b2b_45%,#150a33_70%,#07061a_100%)] text-text-primary",
        className
      )}
    >
      {children}
    </div>
  );
}
