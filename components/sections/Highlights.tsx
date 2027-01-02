import { Container } from "@/components/layout/Container";
import { portfolio } from "@/data/portfolio";

/** Compact strip of key facts: thin dividers, no cards. */
export function Highlights() {
  return (
    <section aria-label="Career highlights">
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-5 border-y border-line py-5 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-line">
          {portfolio.highlights.map(({ value, label }) => (
            <li key={value} className="md:px-6 md:first:pl-0 md:last:pr-0">
              <p className="font-display text-base leading-snug sm:text-lg">{value}</p>
              <p className="mt-0.5 text-[0.8125rem] text-muted">{label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
