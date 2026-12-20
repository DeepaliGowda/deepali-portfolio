import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

type SectionProps = {
  id?: string;
  /** id of the heading that labels this section (for assistive tech). */
  labelledBy?: string;
  tone?: "default" | "subtle";
  /** Thin divider along the top edge instead of enclosing the section in a card. */
  divider?: boolean;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
};

/** Standard vertical rhythm + container for every portfolio section. */
export function Section({
  id,
  labelledBy,
  tone = "default",
  divider = false,
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "py-section",
        tone === "subtle" && "bg-subtle",
        divider && "border-t border-line",
        className,
      )}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
