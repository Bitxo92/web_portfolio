import { contactChannels } from "../config/site";
import { cn } from "../lib/cn";
import { SocialButton } from "./SocialButton";

/** The three contact channels as neon buttons, laid out in a row or a column. */
export function SocialLinks({ direction = "row", size, className, label = "Contact links" }) {
  return (
    <ul
      aria-label={label}
      className={cn("flex items-center", direction === "column" ? "flex-col gap-5" : "flex-row gap-[14px]", className)}
    >
      {contactChannels.map((channel) => (
        <li key={channel.id}>
          <SocialButton channel={channel} size={size} />
        </li>
      ))}
    </ul>
  );
}
