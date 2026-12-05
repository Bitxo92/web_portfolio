import { TechIcon } from "../../../shared/ui/TechIcon";
import { cn } from "../../../shared/lib/cn";

/** A key's logo: a Figma tech asset (string) or a Lucide glyph component. */
export function TechLogo({ icon, className }) {
  if (typeof icon === "string") return <TechIcon name={icon} className={className} />;
  const Glyph = icon;
  return <Glyph aria-hidden="true" strokeWidth={1.75} className={cn("text-text-primary", className)} />;
}
