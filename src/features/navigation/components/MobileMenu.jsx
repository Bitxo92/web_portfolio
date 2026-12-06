import { useEffect, useRef } from "react";
import { m, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SocialLinks } from "../../../shared/ui/SocialLinks";
import { Aurora } from "../../../shared/layout/Aurora";
import { Starfield } from "../../../shared/layout/Starfield";
import { SynthwaveGrid } from "../../../shared/layout/SynthwaveGrid";
import { cn } from "../../../shared/lib/cn";
import { navItems } from "../navigation.data";

/*
 * Full-screen menu for phones: numbered links, then the contact buttons over the grid floor.
 * It opens as a circle growing out of the menu button and closes by shrinking back into it
 * (a 700ms ease-in-out clip-path reveal, after Animate UI's theme toggler). The nav pill with
 * the toggle stays on top, so the same button closes it. While open, the page behind is inert
 * and can't scroll. Reduced motion: a short fade instead of the circle.
 */
const MotionDiv = m.div;
const REVEAL = { duration: 0.7, ease: "easeInOut" };
const FADE = { duration: 0.15 };

export function MobileMenu({ id, active, origin, onClose }) {
  const rootRef = useRef(null);
  const firstLinkRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Everything outside the site header (skip link, main, footer) is out of reach while open.
    const header = rootRef.current?.closest("header");
    const outside = header ? [...header.parentElement.children].filter((el) => el !== header) : [];
    outside.forEach((el) => el.setAttribute("inert", ""));
    firstLinkRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      outside.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const circle = (radius) => `circle(${radius}px at ${origin.x}px ${origin.y}px)`;
  const closed = reducedMotion ? { opacity: 0 } : { clipPath: circle(0) };
  const opened = reducedMotion ? { opacity: 1 } : { clipPath: circle(origin.radius) };

  return (
    <MotionDiv
      ref={rootRef}
      id={id}
      initial={closed}
      animate={opened}
      exit={closed}
      transition={reducedMotion ? FADE : REVEAL}
      className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-bg-base bg-[linear-gradient(180deg,#0d0a2c_0%,#170b38_20%,#0b0b2b_45%,#150a33_70%,#07061a_100%)] px-6 pt-28 pb-9 md:hidden"
    >
      <Aurora tone="violet" className="-top-[210px] -left-[260px] w-[680px]" />
      <Aurora tone="pink" className="top-[390px] left-[60px] w-[560px] opacity-90" />
      <Starfield className="h-[620px]" />
      <SynthwaveGrid className="bottom-0 h-[150px] opacity-60" />

      <nav aria-label="Primary" className="relative">
        <ul>
          {navItems.map((item, index) => {
            const isActive = item.id === active;
            return (
              <li key={item.id} className="border-b border-border-subtle">
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={`#${item.id}`}
                  onClick={onClose}
                  aria-current={isActive ? "location" : undefined}
                  className="flex items-center gap-4 px-1 py-3.5"
                >
                  <span
                    className={cn(
                      "font-mono text-[22px] leading-[26px] tracking-[0.44px]",
                      isActive ? "text-neon-cyan glow-text-cyan" : "text-text-muted"
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-[36px] leading-[42px] font-bold tracking-[-0.36px]",
                      isActive ? "text-neon-violet-soft glow-text-violet" : "text-text-primary"
                    )}
                  >
                    {item.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className={cn("size-5", isActive ? "text-neon-violet-soft" : "text-text-muted")}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <SocialLinks className="relative mt-auto justify-center" />
    </MotionDiv>
  );
}
