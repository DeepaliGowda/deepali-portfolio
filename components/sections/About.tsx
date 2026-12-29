import Image from "next/image";
import { BookOpen, Code2, GraduationCap, PenTool } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

const { about, education, profile } = portfolio;

const valueIcons: Record<(typeof about.values.items)[number]["icon"], ReactNode> = {
  code: <Code2 className="size-6" strokeWidth={1.25} />,
  design: <PenTool className="size-6" strokeWidth={1.25} />,
  learning: <BookOpen className="size-6" strokeWidth={1.25} />,
};

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      {/* Introduction */}
      <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <div className="scroll-reveal">
            <SectionHeading
              id="about-title"
              eyebrow={about.eyebrow}
              title={
                <>
                  {about.title} <em className="block">{about.accent}</em>
                </>
              }
            />
          </div>

          <div className="mt-8 max-w-xl space-y-5 text-muted">
            {about.paragraphs.map((text, i) => (
              <p key={text} style={stagger(Math.min(i, 3))} className={i === 0 ? "lead scroll-reveal" : "scroll-reveal"}>
                {text}
              </p>
            ))}
          </div>

          <p className="scroll-reveal mt-10 max-w-xl font-display text-[1.5rem] italic leading-snug text-accent md:text-[1.75rem]">
            {about.statement}
          </p>

          {/* Only what the hero and contact sections don't already say */}
          <dl className="scroll-reveal mt-10 grid max-w-xl gap-x-10 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
            <div>
              <dt className="eyebrow">Looking for</dt>
              <dd className="mt-1.5 text-[0.9375rem] text-ink">{profile.preferredOpportunities}</dd>
            </div>
            <div>
              <dt className="eyebrow">Work preference</dt>
              <dd className="mt-1.5 text-[0.9375rem] text-ink">{profile.workPreferences}</dd>
            </div>
          </dl>
        </div>

        {/* Arch-shaped image: workspace illustration by default, optional personal photograph */}
        <div className="scroll-reveal relative mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:max-w-none lg:justify-self-end lg:pl-8">
          <div className="relative mx-auto w-full max-w-[26rem] lg:mx-0 lg:ml-auto">
            {/* subtle offset outline arch */}
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-xl border border-line sm:translate-x-4 sm:translate-y-4"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-xl bg-accent-soft shadow-[0_24px_50px_-30px_rgba(36,33,42,0.35)]">
              {about.photo ? (
                <Image
                  src={about.photo.src}
                  alt={about.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 416px, (min-width: 640px) 384px, 90vw"
                  className="object-cover"
                />
              ) : (
                <>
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
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="mt-20 md:mt-28">
        <h3 id="values-title" className="scroll-reveal text-2xl md:text-3xl">
          {about.values.title}
        </h3>
        <ul aria-labelledby="values-title" className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {about.values.items.map((item, i) => (
            <li key={item.title} style={stagger(i)} className="scroll-reveal border-t border-line pt-6">
              <span className="text-accent" aria-hidden>
                {valueIcons[item.icon]}
              </span>
              <h4 className="mt-5 text-xl">{item.title}</h4>
              <p className="mt-3 text-[0.9375rem] text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Currently exploring */}
      <div className="mt-20 grid gap-8 border-t border-line pt-12 md:mt-28 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div className="scroll-reveal">
          <h3 id="interests-title" className="text-2xl md:text-3xl">
            {about.interests.title}
          </h3>
          <p className="mt-4 max-w-md text-[0.9375rem] text-muted">{about.interests.description}</p>
        </div>
        <ul
          aria-labelledby="interests-title"
          className="scroll-reveal grid content-start gap-x-10 gap-y-3 text-ink sm:grid-cols-2"
        >
          {about.interests.items.map((item) => (
            <li
              key={item}
              className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Education — thin divider, no enclosing cards */}
      <div className="scroll-reveal mt-20 border-t border-line pt-12 md:mt-28">
        <h3 id="education-title" className="text-2xl md:text-3xl">
          {about.educationTitle}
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
