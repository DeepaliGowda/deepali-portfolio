import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import {
  ArchitectureDiagram,
  CaseStudySection,
  ChallengeList,
  ContributionList,
  DashList,
  InfoStrip,
  Prose,
  StackList,
} from "@/components/projects/CaseStudyBlocks";
import { CaseStudyNav } from "@/components/projects/CaseStudyNav";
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

/** Drafts (unconfirmed content) are visible while running `next dev`, never in production. */
const SHOW_DRAFTS = process.env.NODE_ENV === "development";

async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { title, kind, context, tagline, description, stack, liveUrl, sourceUrl, caseStudy: cs } = project;
  const next = getNextProject(slug);
  const professional = context === "Professional";

  const architecture = cs.architecture ?? (SHOW_DRAFTS ? cs.pending?.architecture : undefined);
  const architectureIsDraft = !cs.architecture && Boolean(architecture);
  const performance = cs.performance ?? (SHOW_DRAFTS ? cs.pending?.performance : undefined);
  const performanceIsDraft = !cs.performance && Boolean(performance);

  const info = [
    { label: "My role", value: cs.info.role },
    { label: "Project type", value: `${context} project` },
    cs.info.platforms ? { label: "Platform", value: cs.info.platforms } : null,
    { label: cs.info.company ? "Company" : "Built", value: cs.info.company ?? "Independently" },
  ].filter((i): i is { label: string; value: string } => i !== null);

  // Sections render only when they have content. Order follows the case-study structure.
  const hasDecisions = Boolean(cs.solution?.length || architecture || performance?.length);
  const sections = [
    cs.overview?.length && { id: "overview", title: "Project overview" },
    cs.problem && { id: "problem", title: "Problem statement" },
    cs.contributions?.length && { id: "contributions", title: "My role & responsibilities" },
    cs.features?.length && { id: "features", title: "Key features" },
    hasDecisions && { id: "architecture", title: "Architecture & decisions" },
    cs.challenges?.length && { id: "challenges", title: "Challenges & solutions" },
    cs.outcomes?.length && { id: "outcomes", title: "Results & learnings" },
    { id: "stack", title: "Technology stack" },
  ].filter(Boolean) as { id: string; title: string }[];

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      {/* Introduction */}
      <Section className="pb-10 pt-10 md:pb-14 md:pt-14" labelledBy="case-title">
        <Link
          href="/projects"
          className="link-arrow -ml-1 min-h-11 px-1 text-muted no-underline hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden /> Back to projects
        </Link>

        <p className="mt-8 text-[0.8125rem] text-action">{cs.category ?? kind}</p>
        <h1 id="case-title" className="mt-4 max-w-4xl text-[clamp(2.75rem,1.7rem+4.6vw,5.75rem)] leading-[1.04]">
          {title}
        </h1>
        {tagline ? <p className="mt-4 max-w-3xl font-display text-2xl italic text-action md:text-3xl">{tagline}</p> : null}
        <p className="lead mt-8 max-w-2xl">{description}</p>

        {liveUrl || sourceUrl ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {liveUrl ? (
              <Button href={liveUrl} arrow>
                Live Demo
              </Button>
            ) : null}
            {sourceUrl ? (
              <Button href={sourceUrl} variant="outline" arrow>
                Source Code
              </Button>
            ) : null}
          </div>
        ) : null}

        <div className="mt-12">
          <InfoStrip items={info} />
        </div>
      </Section>

      {/* Application showcase */}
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
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_11rem] xl:gap-12">
          <div className="contents xl:order-1 xl:col-start-2 xl:row-start-1 xl:block">
            <CaseStudyNav items={sections} />
          </div>
          <div className="mt-10 flex flex-col gap-14 md:gap-20 xl:col-start-1 xl:row-start-1 xl:mt-0">
            {cs.overview?.length ? (
              <CaseStudySection id="overview" title="Project overview">
                <Prose paragraphs={cs.overview} />
              </CaseStudySection>
            ) : null}

            {cs.problem ? (
              <CaseStudySection id="problem" title="Problem statement">
                {cs.problem.intro?.length ? <Prose paragraphs={cs.problem.intro} /> : null}
                {cs.problem.points?.length ? (
                  <div className="mt-5">
                    <DashList items={cs.problem.points} />
                  </div>
                ) : null}
              </CaseStudySection>
            ) : null}

            {cs.contributions?.length ? (
              <CaseStudySection id="contributions" title="My role & responsibilities" wide>
                <p className="mb-5 text-muted">{cs.info.role}</p>
                <ContributionList items={cs.contributions} />
              </CaseStudySection>
            ) : null}

            {cs.features?.length ? (
              <CaseStudySection id="features" title="Key features">
                <DashList items={cs.features} columns />
              </CaseStudySection>
            ) : null}

            {hasDecisions ? (
              <CaseStudySection
                id="architecture"
                title="Architecture & decisions"
                wide
                draft={architectureIsDraft || performanceIsDraft}
              >
                <div className="space-y-10">
                  {cs.solution?.length ? <Prose paragraphs={cs.solution} className="max-w-3xl" /> : null}
                  {architecture ? <ArchitectureDiagram architecture={architecture} /> : null}
                  {performance?.length ? (
                    <div className="max-w-3xl">
                      <h3 className="eyebrow mb-3">Performance</h3>
                      <DashList items={performance} />
                    </div>
                  ) : null}
                </div>
              </CaseStudySection>
            ) : null}

            {cs.challenges?.length ? (
              <CaseStudySection id="challenges" title="Challenges & solutions" wide>
                <ChallengeList challenges={cs.challenges} />
              </CaseStudySection>
            ) : null}

            {cs.outcomes?.length ? (
              <CaseStudySection id="outcomes" title="Results & learnings">
                <Prose paragraphs={cs.outcomes} />
              </CaseStudySection>
            ) : null}

            <CaseStudySection id="stack" title="Technology stack">
              <StackList stack={stack} />
            </CaseStudySection>
          </div>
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
          <Link href="/projects" className="link-arrow">
            <ArrowLeft className="size-4" aria-hidden /> All projects
          </Link>
        </p>
      </Section>
    </main>
  );
}
