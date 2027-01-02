import { Container } from "@/components/layout/Container";
import { HeroDeviceScene } from "@/components/mockups/HeroDeviceScene";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { portfolio } from "@/data/portfolio";

const { hero } = portfolio;

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="overflow-x-clip pb-6 pt-6 md:pb-8 md:pt-8"
    >
      <Container className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
        {/* Introduction */}
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-xs text-muted">
            <span aria-hidden className="size-2 rounded-full bg-[#4fa57a]" />
            {portfolio.availability}
          </p>

          <h1 id="hero-title" className="mt-5">
            {hero.heading}
          </h1>

          <p className="eyebrow mt-4 uppercase tracking-[0.12em]">{hero.title}</p>

          <p className="lead mt-4 max-w-[34rem]">{hero.description}</p>

          <ul aria-label="Core technologies" className="mt-5 flex flex-wrap gap-2">
            {hero.tags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={hero.primaryCta.href} arrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={portfolio.contact.resumeUrl} variant="outline" download>
              {hero.secondaryCta.label}
            </Button>
          </div>

          <SocialLinks className="-ml-3 mt-4" />
        </div>

        {/* Interactive device mockup */}
        <div className="min-w-0">
          <HeroDeviceScene />
        </div>
      </Container>
    </section>
  );
}
