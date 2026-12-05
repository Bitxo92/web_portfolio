import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "../../../shared/ui/Logo";
import { SocialLinks } from "../../../shared/ui/SocialLinks";
import { Aurora } from "../../../shared/layout/Aurora";
import { Starfield } from "../../../shared/layout/Starfield";
import { SynthwaveGrid } from "../../../shared/layout/SynthwaveGrid";
import { cn } from "../../../shared/lib/cn";
import { navItems } from "../navigation.data";
import { MenuButton } from "./MenuButton";

/** Full-screen menu for phones: numbered links, then the contact buttons over the grid floor. */
export function MobileMenu({ id, active, onClose }) {
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-bg-base bg-[linear-gradient(180deg,#0d0a2c_0%,#170b38_20%,#0b0b2b_45%,#150a33_70%,#07061a_100%)] px-6 pt-28 pb-9 md:hidden"
    >
      <Aurora tone="violet" className="-top-[210px] -left-[260px] w-[680px]" />
      <Aurora tone="pink" className="top-[390px] left-[60px] w-[560px] opacity-90" />
      <Starfield className="h-[620px]" />
      <SynthwaveGrid className="bottom-0 h-[150px] opacity-60" />

      <div className="absolute inset-x-4 top-4 flex items-center justify-between rounded-full py-2.5 pr-2.5 pl-[18px] glass-pill">
        <Logo />
        <MenuButton open onClick={onClose} controls={id} />
      </div>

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
    </div>
  );
}
