import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${portfolio.name} — home`}
      className={cn(
        "font-display text-[1.65rem] leading-none text-ink no-underline hover:text-ink",
        className,
      )}
    >
      deepali<span className="text-accent">.</span>
    </Link>
  );
}
