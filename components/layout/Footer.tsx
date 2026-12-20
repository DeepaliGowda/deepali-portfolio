import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { BackToTop } from "@/components/layout/BackToTop";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line py-12 md:py-14">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-muted">{portfolio.hero.title}</p>
            <p className="mt-1 font-display text-[1.0625rem] italic text-action">
              Designed with intention. Built with passion.
            </p>
          </div>
          <div className="flex flex-col gap-6 md:items-end">
            <SocialLinks className="-ml-3 md:-mr-3 md:ml-0" />
            <BackToTop />
          </div>
        </div>
        <p className="mt-12 border-t border-line pt-6 text-xs text-muted">
          © <CurrentYear /> {portfolio.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
