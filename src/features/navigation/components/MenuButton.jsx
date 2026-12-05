import { forwardRef } from "react";
import { Menu, X } from "lucide-react";

/** 44px round glass button that opens/closes the mobile menu. */
export const MenuButton = forwardRef(function MenuButton({ open, onClick, controls }, ref) {
  const Icon = open ? X : Menu;
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? "Close menu" : "Open menu"}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[rgb(168_85_247/0.45)] bg-[rgb(255_255_255/0.06)] text-text-primary transition-colors duration-200 hover:bg-[rgb(255_255_255/0.1)]"
    >
      <Icon
        aria-hidden="true"
        className="size-5 [filter:drop-shadow(0_0_9px_rgb(168_85_247/0.55))_drop-shadow(0_0_28px_rgb(168_85_247/0.25))]"
        strokeWidth={2}
      />
    </button>
  );
});
