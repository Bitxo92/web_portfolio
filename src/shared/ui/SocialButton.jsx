import { Github, Linkedin, Mail } from "lucide-react";
import { cn } from "../lib/cn";

const platforms = {
  email: { Icon: Mail, tube: "tube-email", ring: "border-brand-email-core", fill: "bg-[rgb(255_92_122/0.06)]" },
  linkedin: { Icon: Linkedin, tube: "tube-linkedin", ring: "border-brand-linkedin-core", fill: "bg-[rgb(59_155_255/0.06)]" },
  github: { Icon: Github, tube: "tube-github", ring: "border-brand-github-core", fill: "bg-[rgb(64_224_208/0.06)]" },
};

const coreText = {
  email: "text-brand-email-core",
  linkedin: "text-brand-linkedin-core",
  github: "text-brand-github-core",
};

/** Round neon tube button for a contact channel (email / LinkedIn / GitHub). */
export function SocialButton({ channel, size = "md", className }) {
  const style = platforms[channel.id];
  if (!style) return null;
  const { Icon } = style;
  return (
    <a
      href={channel.href}
      aria-label={channel.label}
      title={channel.label}
      {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border-[1.5px] tube-glow transition-transform duration-200 ease-out hover:scale-105",
        size === "lg" ? "size-[60px]" : size === "adaptive" ? "size-12 md:size-[60px]" : "size-12",
        style.tube,
        style.ring,
        style.fill,
        className
      )}
    >
      <Icon
        aria-hidden="true"
        strokeWidth={2}
        className={cn(
          "icon-glow",
          size === "lg" ? "size-[26px]" : size === "adaptive" ? "size-[22px] md:size-[26px]" : "size-[22px]",
          coreText[channel.id]
        )}
      />
    </a>
  );
}
