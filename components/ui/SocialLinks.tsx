import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const icons: Record<(typeof portfolio.socials)[number]["label"], ReactNode> = {
  GitHub: <GithubIcon className="size-[18px]" />,
  LinkedIn: <LinkedinIcon className="size-[18px]" />,
  Email: <Mail className="size-[18px]" aria-hidden />,
};

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-1", className)} aria-label="Social links">
      {portfolio.socials.map((social) => {
        const external = social.href.startsWith("http");
        return (
          <li key={social.label}>
            <a
              href={social.href}
              aria-label={social.label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-ink"
            >
              {icons[social.label]}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
