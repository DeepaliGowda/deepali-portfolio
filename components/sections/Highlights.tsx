import { Briefcase, Layers, Smartphone, CodeXml, type LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { portfolio, type HighlightIcon } from "@/data/portfolio";

const icons: Record<HighlightIcon, LucideIcon> = {
  experience: Briefcase,
  platforms: Smartphone,
  production: Layers,
  ownership: CodeXml,
};

/** Minimal strip of key facts — thin dividers, no cards. */
export function Highlights() {
  return (
    <section aria-label="Professional highlights" className="pb-4 md:pb-8">
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-line py-10 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-line md:py-12">
          {portfolio.highlights.map(({ icon, value, label }, i) => {
            const Icon = icons[icon];
            return (
              <li key={value} style={{ "--i": i } as React.CSSProperties} className="scroll-reveal flex flex-col items-center px-2 text-center md:px-6">
                <Icon className="size-6 text-accent/80" strokeWidth={1.25} aria-hidden />
                <p className="mt-4 font-display text-[1.0625rem] leading-snug sm:text-lg">{value}</p>
                <p className="mt-0.5 text-[0.8125rem] text-muted">{label}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
