import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/projects";

export function Projects() {
  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeading
        id="projects-title"
        title="Featured Projects"
        description="Selected mobile and web applications I've worked on."
      />

      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects().map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <div className="mt-8 text-center">
        <Button href="/projects" variant="outline" arrow>
          View All Projects
        </Button>
      </div>
    </Section>
  );
}
