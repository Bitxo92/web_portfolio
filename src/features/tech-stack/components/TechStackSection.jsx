import { useState } from "react";
import { Aurora } from "../../../shared/layout/Aurora";
import { Container } from "../../../shared/layout/Container";
import { SectionHeading } from "../../../shared/ui/SectionHeading";
import { Reveal } from "../../../shared/ui/Reveal";
import { DEFAULT_KEY, techKeys } from "../techStack.data";
import { Keyboard } from "./Keyboard";
import { KeyCallout } from "./KeyCallout";

/*
 * Scene geometry per breakpoint (from the Figma frames):
 *   --u   scale of one Figma unit      phone .42  · tablet .86  · desktop 1
 *   --kx  keyboard shift from centre   phone -6px · tablet -60px · desktop -150px
 *   --ky                               phone -40px · tablet -10px · desktop 0
 * The shift opens the lower-right corner where the key summary sits.
 */
export function TechStackSection() {
  const [selectedId, setSelectedId] = useState(DEFAULT_KEY);
  const selected = techKeys.find((k) => k.id === selectedId) ?? techKeys[0];

  return (
    <section id="tech-stack" aria-labelledby="tech-stack-title" className="relative isolate flex min-h-svh flex-col justify-center pt-24 pb-8 md:pb-12 lg:pb-8">
      <Aurora tone="pink" className="top-[-60px] -left-[25%] -z-10 w-[45%] opacity-50" />
      <Aurora tone="violet" className="top-[220px] left-[50%] -z-10 w-[60%] opacity-80" />

      <Container className="flex flex-col items-center gap-2 md:gap-4 lg:gap-[clamp(16px,3.5svh,56px)]">
        <Reveal className="flex flex-col items-center gap-2 md:gap-2.5">
          <SectionHeading id="tech-stack-title" title="Tech" accent="Stack" />
          <p className="font-mono text-lg leading-5 tracking-[0.72px] text-text-muted">
            (hint: <span className="[@media(pointer:coarse)]:hidden">press</span>
            <span className="hidden [@media(pointer:coarse)]:inline">tap</span> a key)
          </p>
        </Reveal>

        <Reveal
          delay={0.12}
          distance={48}
          className="relative h-[330px] w-full max-w-[350px] [--kx:-6px] [--ky:-40px] [--u:0.42px] [perspective:calc(2200*var(--u))] md:h-[560px] md:max-w-[738px] md:[--kx:-60px] md:[--ky:-10px] md:[--u:0.86px] lg:h-[calc(600*var(--u))] lg:max-w-none lg:[--kx:-150px] lg:[--ky:0px] lg:[--u:clamp(0.62px,calc((100svh-300px)/600),1px)]"
        >
          <Keyboard selectedId={selectedId} onSelect={setSelectedId} />
          <KeyCallout tech={selected} className="absolute right-0 bottom-1.5 md:bottom-2" />
        </Reveal>
      </Container>
    </section>
  );
}
