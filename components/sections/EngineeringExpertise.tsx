import { CloudOff, CloudUpload, Gauge, Layers, ShieldCheck, Smartphone } from "lucide-react";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { expertiseAreas, expertiseIntro, type ExpertiseIcon } from "@/data/expertise";
import { ExpertiseItem } from "./ExpertiseItem";

const icons: Record<ExpertiseIcon, ReactNode> = {
  mobile: <Smartphone className="size-7" strokeWidth={1.25} />,
  offline: <CloudOff className="size-7" strokeWidth={1.25} />,
  security: <ShieldCheck className="size-7" strokeWidth={1.25} />,
  performance: <Gauge className="size-7" strokeWidth={1.25} />,
  delivery: <CloudUpload className="size-7" strokeWidth={1.25} />,
  architecture: <Layers className="size-7" strokeWidth={1.25} />,
};

export function EngineeringExpertise() {
  return (
    <Section id="expertise" divider labelledBy="expertise-title">
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
        <SectionHeading
          id="expertise-title"
          eyebrow={expertiseIntro.eyebrow}
          title={
            <>
              {expertiseIntro.title} <em className="block">{expertiseIntro.accent}</em>
            </>
          }
        />
        <p className="text-[0.9375rem] text-muted md:max-w-md md:justify-self-end">{expertiseIntro.description}</p>
      </div>

      <p className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8125rem] text-muted md:mt-16">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          Applied in my work
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="size-1.5 rounded-full border border-muted/60" />
          Familiar with
        </span>
      </p>

      <div className="mt-8 grid items-start gap-x-12 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
        {expertiseAreas.map((area, i) => (
          <ExpertiseItem key={area.id} area={area} icon={icons[area.icon]} index={i} />
        ))}
      </div>
    </Section>
  );
}
