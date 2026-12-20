import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** TEMPORARY — Phase 1 review page. Replace page.tsx content in Phase 2. */

const colours = [
  { token: "page", cls: "bg-page", light: "#FAF7F4", dark: "#1C1920", note: "Page background" },
  { token: "subtle", cls: "bg-subtle", light: "#F5F0ED", dark: "#24202A", note: "Secondary background" },
  { token: "surface", cls: "bg-surface", light: "#FFFFFF", dark: "#2A2530", note: "Surface" },
  { token: "ink", cls: "bg-ink", light: "#24212A", dark: "#F5F0EA", note: "Primary text" },
  { token: "muted", cls: "bg-muted", light: "#6F6875", dark: "#B9B0BF", note: "Secondary text" },
  { token: "accent", cls: "bg-accent", light: "#8F75A8", dark: "#C3A6DD", note: "Primary accent" },
  { token: "action", cls: "bg-action", light: "#765B91", dark: "#C3A6DD", note: "Action colour" },
  { token: "accent-soft", cls: "bg-accent-soft", light: "#E8DCEF", dark: "#382D43", note: "Soft accent" },
  { token: "line", cls: "bg-line", light: "#E6DFE5", dark: "#3C3543", note: "Border" },
];

function Hex({ light, dark }: { light: string; dark: string }) {
  return (
    <>
      <span className="dark:hidden">{light}</span>
      <span className="hidden dark:inline">{dark}</span>
    </>
  );
}

export function DesignSystemPreview() {
  return (
    <main id="main">
      <Section id="about" labelledBy="type-title">
        <SectionHeading
          as="h1"
          id="type-title"
          eyebrow="00 / Typography"
          title={
            <>
              From ideas to interfaces. <em>Built for every screen.</em>
            </>
          }
          description="Frontend & React Native Developer building scalable, responsive and high-performance digital experiences."
        />

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <p className="eyebrow">Playfair Display — headings</p>
            <h1>Heading one</h1>
            <h2>
              Heading two, <em>italic phrase</em>
            </h2>
            <h3>Heading three</h3>
            <h4>Heading four</h4>
          </div>
          <div className="space-y-6">
            <p className="eyebrow">Inter — body · JetBrains Mono — labels</p>
            <p className="lead">
              Lead paragraph. I&apos;m a Frontend and React Native Developer passionate about
              building digital products that are not only visually appealing but also performant,
              scalable and easy to use.
            </p>
            <p>
              Body text. Currently, I work in the fintech domain, developing banking applications for
              both customers and banking professionals. I enjoy taking ownership of features, solving
              challenging problems and collaborating with teams to deliver meaningful products.
            </p>
            <p className="text-sm text-muted">Small supporting text in the secondary colour.</p>
            <p className="eyebrow">01 / About</p>
            <p>
              A <a href="#type-title">default text link</a> sits inline with body copy.
            </p>
            <div className="flex flex-wrap gap-2">
              {["React Native", "Expo", "TypeScript", "Next.js"].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="experience" divider labelledBy="buttons-title">
        <SectionHeading
          id="buttons-title"
          eyebrow="01 / Buttons & links"
          title={
            <>
              Quiet, <em>confident</em> actions.
            </>
          }
        />
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Button href="#buttons-title" arrow>
            Explore My Work
          </Button>
          <Button href="#buttons-title" variant="outline">
            Download Resume
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
          <a href="#buttons-title" className="link-arrow">
            View Case Study ↗
          </a>
        </div>
        <p className="mt-6 text-sm text-muted">
          Tab through the controls above to review the keyboard focus ring.
        </p>
      </Section>

      <Section id="projects" divider tone="subtle" labelledBy="colour-title">
        <SectionHeading
          id="colour-title"
          eyebrow="02 / Colour"
          title={
            <>
              A soft, <em>sophisticated</em> palette.
            </>
          }
          description="Toggle the theme to see every token switch. Dark mode is tuned, not inverted."
        />
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {colours.map((c) => (
            <li key={c.token}>
              <div className={`${c.cls} h-20 rounded-md border border-line`} />
              <p className="mt-3 text-sm font-medium">{c.token}</p>
              <p className="eyebrow">
                <Hex light={c.light} dark={c.dark} />
              </p>
              <p className="text-xs text-muted">{c.note}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" divider labelledBy="spacing-title">
        <SectionHeading
          id="spacing-title"
          eyebrow="03 / Spacing"
          title={
            <>
              Room to <em>breathe</em>.
            </>
          }
          description="Sections use a fluid vertical rhythm (64–80px mobile → 120–140px desktop). Content is centred at 1280px with 20–96px gutters, separated by thin dividers instead of cards."
        />
      </Section>

      {/* TEMPORARY: lets the Phase 2 scroll-spy be tested before real sections exist */}
      <Section id="contact" divider tone="subtle" labelledBy="contact-title">
        <SectionHeading
          id="contact-title"
          eyebrow="04 / Placeholder"
          title={
            <>
              Test section for <em>navigation</em>.
            </>
          }
        />
      </Section>
    </main>
  );
}
