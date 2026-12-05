import { techIcons } from "../lib/techIcons";
import { cn } from "../lib/cn";

/** Renders a tech logo from the Figma set; `name` is the asset file name (e.g. "fastapi"). */
export function TechIcon({ name, className, alt = "" }) {
  const src = techIcons[name];
  if (!src) return null;
  return <img src={src} alt={alt} className={cn("block object-contain", className)} draggable="false" />;
}
