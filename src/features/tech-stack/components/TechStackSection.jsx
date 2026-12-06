import { useState } from "react";
import { Aurora } from "../../../shared/layout/Aurora";
import { Container } from "../../../shared/layout/Container";
import { SectionHeading } from "../../../shared/ui/SectionHeading";
import { Reveal } from "../../../shared/ui/Reveal";
import { DEFAULT_KEY, techKeys } from "../techStack.data";
import { Keyboard } from "./Keyboard";
import { MonitorRig } from "./MonitorRig";

/*
 * Stage geometry (from the Figma frames). One scale drives everything:
 *   --u  px per keyboard unit: phone ≤.42 · tablet ≤.86 · desktop ≤1, each capped by the
 *        column width (container query) and the screen height so the section fits one screen.
 *   --m  px per monitor design pixel: phone u/.42 · tablet u/.86. Desktop: the Figma ratio 1.174u
 *        (520px wide at u=1, overlapped by the keyboard), or bigger on wide short screens: as large
 *        as the height allows (1.7u keeps monitor + stand inside the stage) without touching the
 *        keyboard (column width minus the keyboard's 793u footprint).
 * Phone and tablet: monitor upper-left, keyboard below and flush right, overlapping the rig so the
 * stand base sits behind the keyboard's back edge. Desktop: monitor at the left, keyboard flush
 * right in front of the monitor's lower-right corner. --kleft anchors the keyboard's projected
 * right corner on the column edge (408 units from its centre).
 */
const stage = [
  "relative flex w-full flex-col",
  "[--u:clamp(0.3px,min(calc(100cqw/793),calc((100svh-240px)/1348)),0.42px)] [--m:calc(var(--u)/0.42)]",
  "md:[--u:clamp(0.6px,min(calc(100cqw/793),calc((100svh-292px)/919)),0.86px)] md:[--m:calc(var(--u)/0.86)]",
  "lg:block lg:[--u:clamp(0.55px,min(calc(100cqw/1200),calc((100svh-250px)/600)),1px)]",
  "lg:[--m:max(calc(var(--u)*1.174),min(calc(var(--u)*1.7),calc((100cqw-793*var(--u)-8px)/443)))]",
].join(" ");

const scene = [
  "relative z-10 w-full [perspective:calc(2200*var(--u))] [--kleft:calc(100%-408*var(--u))]",
  "-mt-[calc(50*var(--m))] h-[calc(285*var(--m))] [--ky:calc(-18*var(--m))]",
  "md:-mt-[calc(140*var(--m))] md:h-[calc(560*var(--m))] md:[--ky:calc(-10*var(--m))]",
  "lg:mt-0 lg:h-[calc(600*var(--u))] lg:[--ky:0px]",
].join(" ");

export function TechStackSection() {
  const [selectedId, setSelectedId] = useState(DEFAULT_KEY);
  const selected = techKeys.find((k) => k.id === selectedId) ?? techKeys[0];

  return (
    <section id="tech-stack" aria-labelledby="tech-stack-title" className="relative isolate flex min-h-svh flex-col justify-center pt-24 pb-8 md:pb-12 lg:pb-8">
      <Aurora tone="pink" className="top-[-60px] -left-[25%] -z-10 w-[45%] opacity-50" />
      <Aurora tone="violet" className="top-[220px] left-[50%] -z-10 w-[60%] opacity-80" />

      <Container className="flex flex-col items-center gap-10 lg:gap-[clamp(16px,3.5svh,56px)]">
        <Reveal className="flex flex-col items-center gap-2 md:gap-2.5">
          <SectionHeading id="tech-stack-title" title="Tech" accent="Stack" />
          <p className="font-mono text-lg leading-5 tracking-[0.72px] text-text-muted">
            (hint: <span className="[@media(pointer:coarse)]:hidden">press</span>
            <span className="hidden [@media(pointer:coarse)]:inline">tap</span> a key)
          </p>
        </Reveal>

        <div className="@container w-full">
          <Reveal delay={0.12} distance={48} className={stage}>
            <MonitorRig
              tech={selected}
              className="z-0 h-[calc(331*var(--m))] self-center md:h-[calc(370*var(--m))] md:self-start lg:absolute lg:top-[calc(-25*var(--u))] lg:left-0 lg:h-auto"
            />
            <div className={scene}>
              <Keyboard selectedId={selectedId} onSelect={setSelectedId} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
