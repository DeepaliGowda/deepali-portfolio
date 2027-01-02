import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ title, description, id, as: Heading = "h2", className }: SectionHeadingProps) {
  return (
    <header className={cn("max-w-2xl", className)}>
      <Heading id={id}>{title}</Heading>
      {description ? <p className="mt-3 text-[0.9375rem] text-muted md:text-base">{description}</p> : null}
    </header>
  );
}
