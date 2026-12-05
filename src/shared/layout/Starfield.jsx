import starfield from "../../assets/sky/starfield.svg";
import { cn } from "../lib/cn";

export function Starfield({ className }) {
  return (
    <img
      src={starfield}
      alt=""
      aria-hidden="true"
      decoding="async"
      draggable="false"
      className={cn("pointer-events-none absolute inset-x-0 top-0 w-full select-none object-cover object-top", className)}
    />
  );
}
