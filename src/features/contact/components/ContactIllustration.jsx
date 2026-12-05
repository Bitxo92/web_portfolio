import avatarWithDog from "../../../assets/images/avatar-with-dog.webp";
import glow from "../../../assets/contact/glow.svg";
import neonFloor from "../../../assets/contact/neon-floor.svg";
import { cn } from "../../../shared/lib/cn";

// Layer boxes as % of the 340 × 440 Figma frame, glow bleed included.
export function ContactIllustration({ className }) {
  return (
    <div className={cn("relative aspect-[340/440] shrink-0", className)}>
      <img
        src={glow}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute max-w-none"
        style={{ left: "-20.59%", top: "9.55%", width: "141.18%", height: "109.09%" }}
      />
      <img
        src={neonFloor}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute max-w-none"
        style={{ left: "-9.41%", top: "75.91%", width: "118.82%", height: "35.91%" }}
      />
      <img
        src={avatarWithDog}
        alt="Illustration of Alejandro working on a laptop with his German shepherd"
        width="280"
        height="420"
        loading="lazy"
        decoding="async"
        className="absolute object-contain"
        style={{ left: "8.82%", top: "2.73%", width: "82.35%", height: "95.45%" }}
      />
    </div>
  );
}
