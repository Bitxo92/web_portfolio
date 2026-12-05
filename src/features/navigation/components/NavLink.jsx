import { cn } from "../../../shared/lib/cn";

/** Desktop/tablet nav link: label with a neon indicator bar under the active one. */
export function NavLink({ item, active }) {
  return (
    <a
      href={`#${item.id}`}
      aria-current={active ? "location" : undefined}
      className="group flex flex-col items-center gap-1.5 p-1.5"
    >
      <span
        className={cn(
          "text-[15px] leading-5 font-medium whitespace-nowrap transition-colors duration-200",
          active ? "text-neon-violet-core neon-text-s-violet" : "text-text-secondary group-hover:text-text-primary"
        )}
      >
        {item.label}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "h-[3px] w-[18px] rounded-[2px] transition-opacity duration-200",
          active ? "bg-neon-violet-core tube-violet tube-glow" : "bg-gradient-to-r from-neon-violet to-neon-cyan opacity-0"
        )}
      />
    </a>
  );
}
