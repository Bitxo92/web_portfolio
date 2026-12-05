import { Container } from "../../../shared/layout/Container";
import { SynthwaveGrid } from "../../../shared/layout/SynthwaveGrid";
import { Logo } from "../../../shared/ui/Logo";
import { TechIcon } from "../../../shared/ui/TechIcon";
import { site } from "../../../shared/config/site";

const poweredBy = [
  { icon: "react", label: "React" },
  { icon: "vite", label: "Vite" },
  { icon: "tailwind", label: "Tailwind CSS" },
];

/** Sits on the synthwave floor, which rises from the page bottom into the contact section. */
export function Footer() {
  return (
    <footer className="relative pb-6 lg:pb-3.5">
      <SynthwaveGrid variant="contact" className="-top-(--floor-rise) bottom-0 opacity-55" />
      <Container className="flex flex-col items-center gap-5 lg:flex-row lg:justify-between">
        <a href="#hero" aria-label="Back to top">
          <Logo />
        </a>
        <p className="text-center text-sm leading-[22px] text-text-muted">
          © {site.year} {site.name}. All rights reserved.
        </p>
        <div className="flex flex-col items-center gap-2">
          <p className="font-mono text-sm leading-4 tracking-[0.56px] text-text-muted">POWERED BY</p>
          <ul className="flex items-center gap-3">
            {poweredBy.map((tool) => (
              <li key={tool.icon}>
                <TechIcon name={tool.icon} alt={tool.label} className="size-5" />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
