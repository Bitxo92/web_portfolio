import { Aurora } from "../../../shared/layout/Aurora";
import { Starfield } from "../../../shared/layout/Starfield";
import { SynthwaveGrid } from "../../../shared/layout/SynthwaveGrid";
import { Container } from "../../../shared/layout/Container";
import { SocialLinks } from "../../../shared/ui/SocialLinks";
import { Reveal } from "../../../shared/ui/Reveal";
import { heroCopy } from "../hero.data";
import { AvatarRing } from "./AvatarRing";
import { TypedRole } from "./TypedRole";
import { ScrollCue } from "./ScrollCue";

/**
 * Desktop: intro on the left, portrait + contact buttons on the right.
 * Tablet/phone: one centred column — greeting, portrait, name, role, description, buttons.
 * The two desktop columns use `display: contents` below lg so `order` can restack their children;
 * the reveals sit on those children (not on wrappers) so the reordering keeps working.
 */
export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pt-24 pb-[100px] md:pt-[100px] md:pb-[min(200px,18svh)] lg:pt-[84px] lg:pb-[min(190px,21svh)]"
    >
      <Aurora tone="violet" className="-top-[195px] -left-[55%] -z-10 w-[143%] md:-top-[225px] md:-left-[30%] md:w-[78%] lg:-top-[390px]" />
      <Aurora tone="cyan" className="-top-[185px] left-[48%] -z-10 w-[120%] md:-top-[214px] md:left-[58%] md:w-[65%] lg:-top-[370px]" />
      <Aurora tone="pink" className="top-[253px] left-[36%] -z-10 w-[110%] md:top-[379px] md:left-[46%] md:w-[60%] lg:top-[190px]" />
      <Starfield className="-z-10 h-[83%] lg:h-[79%]" />
      <SynthwaveGrid className="bottom-0 -z-10 h-[76px] opacity-60 md:h-[min(200px,18svh)] lg:h-[min(190px,21svh)]" />

      <Container>
        <div className="flex flex-col items-center gap-2.5 text-center md:gap-[18px] lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:text-left">
          <div className="contents lg:flex lg:flex-col lg:items-start lg:gap-4">
            <Reveal
              as="p"
              aria-hidden="true"
              className="order-1 rotate-[4deg] font-script text-[52px] leading-[50px] text-neon-pink-core neon-text-m-pink md:text-[68px] md:leading-[66px] lg:text-[clamp(64px,9.8svh,88px)] lg:leading-[0.955]"
            >
              {heroCopy.greeting}
            </Reveal>
            <Reveal
              as="h1"
              delay={0.12}
              id="hero-title"
              className="order-3 flex flex-col font-neon text-[64px] leading-[62px] tracking-[-0.64px] md:text-[96px] md:leading-[92px] md:tracking-[-0.96px] lg:text-[clamp(84px,13.3svh,120px)] lg:leading-[0.934] lg:tracking-[-0.01em]"
            >
              <span className="sr-only">{heroCopy.greeting} </span>
              <span className="text-neon-violet-core neon-text-xl-violet">{heroCopy.firstName}</span>
              <span className="text-text-primary neon-text-xl-white">{heroCopy.lastName}</span>
            </Reveal>
            <Reveal delay={0.22} className="order-4">
              <TypedRole />
            </Reveal>
            <Reveal
              as="p"
              delay={0.3}
              className="order-5 max-w-[350px] text-base leading-[26px] text-text-secondary md:max-w-[600px] md:text-lg md:leading-[30px] lg:max-w-[520px]"
            >
              {heroCopy.description}
            </Reveal>
          </div>

          <div className="contents lg:flex lg:flex-col lg:items-center lg:gap-7">
            <Reveal delay={0.08} distance={40} className="order-2 my-2 md:my-0">
              <AvatarRing className="w-[208px] md:w-[clamp(240px,calc(100svh-810px),322px)] lg:w-[clamp(300px,calc(100svh-330px),468px)]" />
            </Reveal>
            <Reveal delay={0.4} className="order-6 mt-3.5 md:mt-[18px] lg:mt-0">
              <SocialLinks className="gap-4 lg:gap-[14px]" />
            </Reveal>
          </div>
        </div>
      </Container>

      <ScrollCue className="absolute bottom-[22px] left-1/2 hidden -translate-x-1/2 md:flex" />
    </section>
  );
}
