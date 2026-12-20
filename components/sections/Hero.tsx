import { Container } from "@/components/layout/Container";
import { HeroDeviceScene } from "@/components/mockups/HeroDeviceScene";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { portfolio } from "@/data/portfolio";

const { hero } = portfolio;

/** Delay (ms) for the staggered entrance; see `.reveal` in globals.css. */
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100svh-4rem)] items-center overflow-x-clip py-12 md:min-h-[calc(100svh-5rem)] md:py-16"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Introduction */}
        <div className="max-w-xl">
          <p
            className="reveal inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-xs text-muted"
            style={delay(0)}
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-[#4fa57a]" />
            </span>
            {portfolio.availability}
          </p>

          <h1
            id="hero-title"
            className="reveal mt-8 text-[clamp(2.5rem,1.55rem+3.6vw,4.5rem)] leading-[1.06]"
            style={delay(100)}
          >
            {hero.heading}
            <em className="mt-1 block">{hero.accent}</em>
          </h1>

          <p className="reveal eyebrow mt-7 uppercase tracking-[0.12em]" style={delay(200)}>
            {hero.title}
          </p>

          <p className="reveal lead mt-5 max-w-[34rem]" style={delay(280)}>
            {hero.description}
          </p>

          <div className="reveal mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(360)}>
            <Button href={hero.primaryCta.href} arrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={portfolio.contact.resumeUrl} variant="outline" download>
              {hero.secondaryCta.label}
            </Button>
          </div>

          <SocialLinks className="reveal -ml-3 mt-8" />
        </div>

        {/* Interactive device mockup */}
        <div className="reveal min-w-0" style={delay(150)}>
          <HeroDeviceScene />
        </div>
      </Container>
    </section>
  );
}
