import { Container } from "@/components/layout/Container";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { portfolio } from "@/data/portfolio";

const { hero } = portfolio;

/** Opaque in the middle, fully transparent at the edges: the image melts into the page. */
const FADE = "radial-gradient(ellipse 54% 52% at 50% 50%, #000 42%, rgb(0 0 0 / 0.55) 70%, transparent 100%)";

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

        {/* Portrait: edges fade into the page background, so there is no frame or border */}
        <div className="mx-auto w-full max-w-[20rem] min-w-0 sm:max-w-[24rem] lg:max-w-[27rem] lg:justify-self-center">
          <Image
            src="/assets/hero/deepali.webp"
            alt="Illustration of Deepali waving from her desk, with a laptop and floating code and interface windows behind her."
            width={864}
            height={1152}
            priority
            sizes="(min-width: 1024px) 432px, (min-width: 640px) 384px, 320px"
            className="h-auto w-full select-none"
            style={{ maskImage: FADE, WebkitMaskImage: FADE }}
          />
        </div>
      </Container>
    </section>
  );
}
