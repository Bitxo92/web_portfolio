import { useCallback, useRef, useState } from "react";
import { Logo } from "../../../shared/ui/Logo";
import { Container } from "../../../shared/layout/Container";
import { navItems } from "../navigation.data";
import { useActiveSection } from "../hooks/useActiveSection";
import { NavLink } from "./NavLink";
import { MenuButton } from "./MenuButton";
import { MobileMenu } from "./MobileMenu";

const sectionIds = navItems.map((item) => item.id);
const MENU_ID = "mobile-menu";

/** Floating glass pill nav. Links from tablet up; a full-screen menu on phones. */
export function Navbar() {
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 md:top-5">
      <Container>
        <div className="flex items-center justify-between rounded-full py-2.5 pr-2.5 pl-[18px] glass-pill md:pr-5 md:pl-[26px]">
          <a href="#hero" aria-label="Alejandro Patiño, back to top">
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
            <MenuButton ref={menuButtonRef} open={menuOpen} onClick={() => setMenuOpen(true)} controls={MENU_ID} />
          </div>
        </div>
      </Container>
      {menuOpen ? <MobileMenu id={MENU_ID} active={active} onClose={closeMenu} /> : null}
    </header>
  );
}
