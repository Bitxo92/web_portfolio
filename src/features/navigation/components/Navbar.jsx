import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Logo } from "../../../shared/ui/Logo";
import { Container } from "../../../shared/layout/Container";
import { navItems } from "../navigation.data";
import { useActiveSection } from "../hooks/useActiveSection";
import { NavLink } from "./NavLink";
import { MenuButton } from "./MenuButton";
import { MobileMenu } from "./MobileMenu";

const sectionIds = navItems.map((item) => item.id);
const MENU_ID = "mobile-menu";

/** Floating glass pill nav. Links from tablet up; on phones a toggle opens a full-screen menu. */
export function Navbar() {
  const active = useActiveSection(sectionIds);
  // null while closed; otherwise where the reveal starts (the button's centre) and how far it grows
  const [menu, setMenu] = useState(null);
  const menuButtonRef = useRef(null);

  const closeMenu = useCallback(() => {
    setMenu(null);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  const toggleMenu = () => {
    if (menu) return closeMenu();
    const box = menuButtonRef.current.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    setMenu({ x, y, radius });
  };

  // The menu only exists on phones: close it if the window grows past the tablet breakpoint.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const onChange = () => wide.matches && setMenu(null);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 md:top-5">
      {/* z-50 keeps the pill (and its toggle) above the menu overlay (z-40) inside the header */}
      <Container className="z-50">
        <div className="flex items-center justify-between rounded-full py-2.5 pr-2.5 pl-[18px] glass-pill md:pr-5 md:pl-[26px]">
          <a href="#hero" aria-label="Alejandro Patiño, back to top" onClick={menu ? closeMenu : undefined}>
            <Logo />
          </a>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-start gap-1.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <NavLink item={item} active={item.id === active} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:hidden">
            <MenuButton ref={menuButtonRef} open={Boolean(menu)} onClick={toggleMenu} controls={MENU_ID} />
          </div>
        </div>
      </Container>
      <AnimatePresence>
        {menu ? <MobileMenu key="menu" id={MENU_ID} active={active} origin={menu} onClose={closeMenu} /> : null}
      </AnimatePresence>
    </header>
  );
}
