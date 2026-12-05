import { House } from "lucide-react";
import { PageBackground } from "../shared/layout/PageBackground";
import { Aurora } from "../shared/layout/Aurora";
import { Starfield } from "../shared/layout/Starfield";
import { SynthwaveGrid } from "../shared/layout/SynthwaveGrid";
import { NeonButton } from "../shared/ui/NeonButton";

export function NotFoundPage() {
  return (
    <PageBackground className="flex items-center justify-center">
      <Aurora tone="violet" className="-top-[300px] -left-[30%] w-[80%]" />
      <Aurora tone="pink" className="top-[40%] left-[45%] w-[60%]" />
      <Starfield className="h-[80%]" />
      <SynthwaveGrid className="bottom-0 h-[190px] opacity-60" />
      <main className="relative flex flex-col items-center gap-6 px-5 text-center">
        <h1 className="font-neon text-[120px] leading-none text-neon-violet-core neon-text-xl-violet md:text-[180px]">404</h1>
        <p className="text-2xl leading-8 font-bold text-text-primary glow-text-white">This page went dark.</p>
        <p className="max-w-[420px] text-base leading-[26px] text-text-secondary">
          The link may be broken, or the page may have moved.
        </p>
        <NeonButton variant="primary" href="/" icon={House}>
          Back to the homepage
        </NeonButton>
      </main>
    </PageBackground>
  );
}
