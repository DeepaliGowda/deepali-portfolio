import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** e.g. "01 / About" */
  eyebrow: string;
  /** Wrap the italic phrase in <em>. */
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("max-w-2xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading id={id} className="mt-4">
        {title}
      </Heading>
      {description ? <p className="lead mt-5">{description}</p> : null}
    </header>
  );
}
