import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectVisualContent } from "./visuals";

/** A project's device mockup in its scaled 640 × 420 design box. */
export function ProjectVisual({ project, size = "card" }: { project: Project; size?: "card" | "lg" }) {
  return (
    <div
      className={cn("project-visual", size === "lg" && "project-visual-lg")}
      role="img"
      aria-label={`${project.title}: illustrative device preview`}
    >
      <div className="project-visual-inner" aria-hidden>
        <ProjectVisualContent project={project} />
      </div>
    </div>
  );
}
