import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { portfolio } from "@/data/portfolio";

const title = `All Projects | ${portfolio.name}`;
const description = "Mobile and web applications built by Deepali M V, with a case study for each project.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title, description, type: "website", siteName: portfolio.name, url: "/projects" },
  twitter: { card: "summary_large_image", title, description },
};

export default function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Section className="pt-8 md:pt-10" labelledBy="all-projects-title">
        <Link href="/#projects" className="link-arrow -ml-1 min-h-11 px-1 text-muted no-underline hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Back to home
        </Link>
        <SectionHeading
          as="h1"
          id="all-projects-title"
          className="mt-4"
          title="All Projects"
          description="Selected mobile and web applications I've worked on."
        />
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
