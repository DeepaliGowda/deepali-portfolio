import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { BlockList, Blocks, CaseStudySection } from "@/components/projects/CaseStudyBlocks";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { Button } from "@/components/ui/Button";
import { getNextProject, getProject, projects } from "@/data/projects";
import { portfolio } from "@/data/portfolio";

const PROFESSIONAL_NOTICE =
  "The visuals presented here are illustrative recreations and do not contain actual customer or proprietary company data.";
const PERSONAL_NOTICE = "The visuals presented here are illustrative recreations of the interface.";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} — Case Study | ${portfolio.name}`;
  const description = project.description;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      siteName: portfolio.name,
      url: `/projects/${slug}`,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function CaseStudyPage({ params }: { params: Promise<Params> }) {
  // `params` is URL data: read it inside Suspense so the route's app shell can be shared
  // across all case-study links (Partial Prefetching). Known slugs are still prerendered.
  return (
    <Suspense fallback={<main id="main" className="min-h-[70vh]" aria-busy="true" />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { title, kind, context, tagline, description, stack, liveUrl, caseStudy: cs } = project;
  const next = getNextProject(slug);
  const professional = context === "Professional";

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      {/* Header */}
      <Section className="pb-10 pt-10 md:pb-14 md:pt-14" labelledBy="case-title">
        <Link
          href="/#projects"
          className="link-arrow -ml-1 min-h-11 px-1 text-muted no-underline hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden /> Back to projects
        </Link>

        <p className="mt-8 text-[0.8125rem] text-action">
          {kind}
          <span aria-hidden className="mx-2 text-muted">
            •
          </span>
          <span className="text-muted">{context}</span>
        </p>
        <h1 id="case-title" className="mt-4 max-w-4xl text-[clamp(2.75rem,1.7rem+4.6vw,5.75rem)] leading-[1.04]">
          {title}
        </h1>
        {tagline ? <p className="mt-4 font-display text-2xl italic text-accent md:text-3xl">{tagline}</p> : null}
        <p className="lead mt-8 max-w-2xl">{description}</p>

        {liveUrl ? (
          <div className="mt-8">
            <Button href={liveUrl} arrow>
              Live Demo
            </Button>
          </div>
        ) : null}
      </Section>

      {/* Large device mockup */}
      <Container>
        <div className="relative flex justify-center overflow-hidden rounded-2xl border border-line bg-accent-soft/45 px-4 py-10 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,var(--surface),transparent)] opacity-60"
          />
          <ProjectVisual project={project} size="lg" />
        </div>
        <p className="mt-4 max-w-3xl text-sm text-muted">{professional ? PROFESSIONAL_NOTICE : PERSONAL_NOTICE}</p>
      </Container>

      {/* Content */}
      <Section>
        <div className="flex flex-col gap-14 md:gap-20">
          <CaseStudySection id="overview" title="Overview">
            <div className="space-y-4 text-muted">
              <p className="lead">{description}</p>
            </div>
            <Blocks blocks={cs.overview} className="mt-4" />
          </CaseStudySection>

          <CaseStudySection id="role" title="My role & responsibilities">
            <Blocks blocks={cs.role} />
            <h3 className="eyebrow mb-4 mt-8">Responsibilities</h3>
            <BlockList blocks={cs.responsibilities} />
          </CaseStudySection>

          <CaseStudySection id="stack" title="Technology stack">
            <ul aria-label="Technologies" className="flex flex-wrap gap-2">
              {stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="problem" title="The problem">
            <Blocks blocks={cs.problem} />
          </CaseStudySection>

          <CaseStudySection id="solution" title="The solution">
            <Blocks blocks={cs.solution} />
          </CaseStudySection>

          <CaseStudySection id="features" title="Key features">
            <BlockList blocks={cs.features} />
          </CaseStudySection>

          <CaseStudySection id="implementation" title="Technical implementation">
            <Blocks blocks={cs.implementation} />
          </CaseStudySection>

          <CaseStudySection id="challenges" title="Technical challenges & solutions">
            <ul className="space-y-8">
              {cs.challenges.map((c, i) => (
                <li key={i} className="space-y-3">
                  <h3 className="eyebrow">Challenge {String(i + 1).padStart(2, "0")}</h3>
                  <Blocks blocks={[c.challenge]} />
                  <h3 className="eyebrow pt-2">Solution</h3>
                  <Blocks blocks={[c.solution]} />
                </li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="performance" title="Performance considerations">
            <Blocks blocks={cs.performance} />
          </CaseStudySection>

          <CaseStudySection id="outcomes" title="Outcomes & learnings">
            <Blocks blocks={cs.outcomes} />
          </CaseStudySection>
        </div>
      </Section>

      {/* Next project */}
      <Section divider tone="subtle" labelledBy="next-title">
        <p id="next-title" className="eyebrow">
          Next project
        </p>
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-6 block max-w-4xl no-underline hover:no-underline"
        >
          <span className="block text-sm text-muted">
            {next.kind} • {next.context}
          </span>
          <span className="mt-2 flex items-start justify-between gap-6 font-display text-[clamp(2rem,1.4rem+3vw,4rem)] leading-[1.08] text-ink transition-colors group-hover:text-accent">
            {next.title}
            <ArrowUpRight
              className="mt-2 size-7 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:size-9"
              aria-hidden
            />
          </span>
        </Link>
        <p className="mt-10">
          <Link href="/#projects" className="link-arrow">
            <ArrowLeft className="size-4" aria-hidden /> All projects
          </Link>
        </p>
      </Section>
    </main>
  );
}
