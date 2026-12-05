import { PageBackground } from "../shared/layout/PageBackground";
import { Navbar } from "../features/navigation";
import { HeroSection } from "../features/hero";
import { AboutSection } from "../features/about";
import { TechStackSection } from "../features/tech-stack";
import { ContactSection } from "../features/contact";
import { Footer } from "../features/footer";

export function HomePage() {
  return (
    <PageBackground>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-bg-elevated focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <ContactSection />
      </main>
      <Footer />
    </PageBackground>
  );
}
