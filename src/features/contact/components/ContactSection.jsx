import { Aurora } from "../../../shared/layout/Aurora";
import { Container } from "../../../shared/layout/Container";
import { SectionHeading } from "../../../shared/ui/SectionHeading";
import { SocialLinks } from "../../../shared/ui/SocialLinks";
import { Reveal } from "../../../shared/ui/Reveal";
import { contactCopy } from "../contact.data";
import { ContactIllustration } from "./ContactIllustration";

/**
 * One layout on every screen: the illustration with the three neon buttons stacked beside it,
 * centred copy below. On desktop the illustration scales with the viewport height so the
 * section always fits one screen. The bottom padding is where the footer's synthwave floor rises.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate flex min-h-svh flex-col justify-center pt-24 pb-(--floor-rise) lg:pt-[88px]"
    >
      <Aurora tone="cyan" className="top-[440px] -left-[25%] -z-10 w-[47%] opacity-80" />
      <Aurora tone="violet" className="top-[-15px] left-[47%] -z-10 w-[61%]" />

      <Container className="flex flex-col items-center gap-10 lg:gap-[clamp(20px,3.5svh,40px)]">
        <Reveal>
          <SectionHeading id="contact-title" title="Let's" accent="Connect" />
        </Reveal>

        <div className="flex w-full flex-col items-center gap-6 lg:gap-[clamp(16px,3svh,28px)]">
          <Reveal delay={0.1} distance={28} className="flex items-center gap-7 md:gap-14 lg:gap-16">
            <ContactIllustration className="w-[200px] md:w-[272px] lg:w-[clamp(180px,calc((85svh-310px)*0.773),300px)]" />
            <SocialLinks direction="column" className="gap-5 md:gap-[26px]" size="adaptive" />
          </Reveal>

          <Reveal delay={0.2} className="flex w-full flex-col items-center gap-4 text-center">
            <h3 className="text-[28px] leading-[34px] font-bold tracking-[-0.28px] text-text-primary glow-text-white md:text-[48px] md:leading-[52px] md:tracking-[-0.96px]">
              {contactCopy.title}
            </h3>
            <p className="max-w-[560px] text-base leading-[26px] text-text-secondary md:text-lg md:leading-[30px] lg:max-w-[680px]">
              {contactCopy.body}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
