import { cn } from "../lib/cn";

const variants = {
  // Gradient violet → pink capsule with a pink tube edge (About "Contact").
  primary:
    "border-[1.5px] border-neon-pink-core bg-gradient-to-r from-[#b347ff] to-[#ff2d95] text-text-primary tube-pink tube-glow",
  // Cyan tube outline (About "Download CV").
  outline:
    "border-2 border-neon-cyan-core bg-[rgb(34_211_238/0.04)] text-neon-cyan-core neon-text-s-cyan tube-cyan tube-glow",
};

/** Capsule button/link from the Figma "Button" set. Renders an <a> when `href` is given. */
export function NeonButton({ variant = "primary", href, icon, iconClassName, children, className, ...rest }) {
  const Icon = icon;
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-[15px] text-base leading-5 font-bold transition-[transform,filter] duration-200 ease-out hover:-translate-y-0.5 hover:brightness-110",
        variants[variant],
        className
      )}
      {...rest}
    >
      <span>{children}</span>
      {Icon ? <Icon aria-hidden="true" className={cn("size-[18px] shrink-0", iconClassName)} strokeWidth={2} /> : null}
    </Tag>
  );
}
