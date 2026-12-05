import { cn } from "../lib/cn";

/** Content column: 1200px on desktop with the design's 120px gutters at 1440. */
export function Container({ className, children }) {
  return <div className={cn("relative mx-auto w-full max-w-[1280px] px-5 md:px-12 xl:px-10", className)}>{children}</div>;
}
