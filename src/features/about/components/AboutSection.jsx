import { Download, Mail } from "lucide-react";
import { Aurora } from "../../../shared/layout/Aurora";
import { Container } from "../../../shared/layout/Container";
import { SectionHeading } from "../../../shared/ui/SectionHeading";
import { NeonButton } from "../../../shared/ui/NeonButton";
import { Reveal, RevealGroup } from "../../../shared/ui/Reveal";
import { site } from "../../../shared/config/site";
import { aboutCopy, services } from "../about.data";
import { ServiceCard } from "./ServiceCard";

/**
 * Phone: headline → story → two half-width buttons → compact service rows.
 * Tablet: headline + stacked buttons | neon divider | story; service rows with full text.
 * Desktop: headline + inline buttons | divider | story; three vertical service cards.
 * The two columns use `display: contents` on phones so `order` can interleave their children.
 */
export function AboutSection() {
  const { headline, paragraphs } = aboutCopy;
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate flex min-h-svh flex-col justify-center pt-24 pb-7 md:pb-14 lg:pb-10 short:pt-[88px] short:pb-4">
      <Aurora tone="cyan" className="-top-[86px] left-[51%] -z-10 w-[61%]" />
      <Aurora tone="violet" className="top-[315px] -left-[25%] -z-10 w-[62%] opacity-60" />
      <Aurora tone="pink" className="top-[538px] left-[20%] -z-10 w-[48%] opacity-70" />

      <Container className="flex flex-col items-center gap-5 md:gap-8 lg:gap-[clamp(16px,3.4svh,36px)]">
        <Reveal>
          <SectionHeading id="about-title" title="About" accent="Me" />
        </Reveal>

        <div className="flex w-full flex-col gap-2.5 md:flex-row md:items-start md:gap-10 lg:gap-16">
          <div className="contents md:flex md:w-[330px] md:shrink-0 md:flex-col md:gap-6 lg:w-[clamp(360px,36vw,520px)] lg:gap-7 short:gap-5">
            <Reveal as="h3" className="order-1 md:order-none text-[28px] leading-[34px] font-bold tracking-[-0.28px] text-text-primary neon-text-s-white md:text-[40px] md:leading-[46px] md:tracking-[-0.6px] lg:text-[48px] lg:leading-[52px] lg:tracking-[-0.96px] short:text-[38px] short:leading-[44px] short:tracking-[-0.76px]">
              {headline.before}
              <span className="text-neon-cyan">{headline.highlight}</span>
              {headline.after}
            </Reveal>
            <Reveal delay={0.2} className="order-3 mt-1.5 grid grid-cols-2 gap-2.5 md:order-none md:mt-0 md:flex md:flex-col md:gap-3 lg:flex-row lg:flex-wrap">
              <NeonButton variant="primary" href="#contact" icon={Mail} iconClassName="hidden md:block" className="w-full px-3 md:px-7 lg:w-auto">
                Contact
              </NeonButton>
              <NeonButton
                variant="outline"
                href={site.cvUrl}
                icon={Download}
                iconClassName="hidden md:block"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-3 md:px-7 lg:w-auto"
              >
                Download CV
              </NeonButton>
            </Reveal>
          </div>

          <div className="contents md:flex md:flex-1 md:gap-6">
            <Reveal
              as="span"
              delay={0.1}
              aria-hidden="true"
              className="hidden w-0.5 shrink-0 self-stretch rounded-[1px] bg-neon-violet-core tube-violet tube-glow md:block"
            />
            <Reveal delay={0.1} className="order-2 flex flex-col gap-2.5 text-sm leading-[22px] text-text-secondary md:gap-4 md:text-base md:leading-[26px] short:text-[15px] short:leading-6">
              {paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>
          </div>
        </div>

        <RevealGroup as="ul" delay={0.1} className="grid w-full gap-2.5 md:gap-3 lg:grid-cols-3 lg:gap-6">
          {services.map(({ id, ...service }) => (
            <li key={id}>
              <ServiceCard {...service} />
            </li>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
