import { Container } from "@/components/layout/Container";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line py-6">
      <Container className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-muted">
          <p className="text-ink">
            {portfolio.name} · {portfolio.role}
          </p>
          <p className="mt-0.5 text-xs">
            © <CurrentYear /> {portfolio.name}
          </p>
        </div>
        <SocialLinks className="-ml-3 md:-mr-3 md:ml-0" />
      </Container>
    </footer>
  );
}
