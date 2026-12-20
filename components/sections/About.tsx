import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

const { about, education } = portfolio;

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        {/* Copy */}
        <div className="scroll-reveal">
          <SectionHeading id="about-title" eyebrow="01 / About" title="A little about me." />
          <div className="mt-8 max-w-xl space-y-5 text-muted">
            {about.paragraphs.map((text, i) => (
              <p key={text} className={i === 0 ? "lead" : undefined}>
                {text}
              </p>
            ))}
          </div>
        </div>

        {/* Arch-shaped still life (theme-specific image, swapped with CSS) */}
        <div className="scroll-reveal relative mx-auto w-full max-w-sm lg:max-w-none lg:justify-self-end lg:pl-8">
          <div className="relative mx-auto w-full max-w-[26rem] lg:mx-0 lg:ml-auto">
            {/* subtle offset outline arch */}
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-t-[999px] rounded-b-xl border border-line"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-xl bg-accent-soft">
              <Image
                src="/assets/about/workspace-light.webp"
                alt={about.imageAlt}
                fill
                sizes="(min-width: 1024px) 416px, (min-width: 640px) 384px, 90vw"
                className="object-cover object-[60%_50%] dark:hidden"
              />
              <Image
                src="/assets/about/workspace-dark.webp"
                alt={about.imageAlt}
                fill
                sizes="(min-width: 1024px) 416px, (min-width: 640px) 384px, 90vw"
                className="hidden object-cover object-[100%_50%] dark:block"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Education — thin divider, no enclosing cards */}
      <div className="scroll-reveal mt-20 border-t border-line pt-12 md:mt-28">
        <h3 id="education-title" className="text-2xl">
          Education
        </h3>
        <ul
          aria-labelledby="education-title"
          className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-12 lg:gap-20"
        >
          {education.map((item) => (
            <li key={item.degree} className="flex gap-4">
              <GraduationCap className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
              <div>
                <h4 className="text-lg leading-snug">{item.degree}</h4>
                <p className="mt-1 text-sm text-muted">{item.institution}</p>
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
                  <span>{item.period}</span>
                  <span aria-hidden className="h-3 w-px bg-line" />
                  <span>CGPA: {item.cgpa}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
