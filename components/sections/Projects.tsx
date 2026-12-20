import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { ProjectsGallery } from "@/components/projects/ProjectsGallery";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export function Projects() {
  const items = projects.map((project) => ({
    slug: project.slug,
    kind: project.kind,
    context: project.context,
    node: <ProjectShowcase project={project} />,
  }));

  return (
    <Section id="projects" divider labelledBy="projects-title">
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
        <SectionHeading id="projects-title" eyebrow="03 / Projects" title="A selection of my work." />
        <p className="text-[0.9375rem] text-muted md:max-w-md md:justify-self-end">
          A collection of professional and personal projects showcasing my experience in mobile
          development, frontend engineering and building practical digital solutions.
        </p>
      </div>

      <div className="mt-12 md:mt-16">
        <ProjectsGallery items={items} />
      </div>
    </Section>
  );
}
