import Image from "next/image";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

const { contact, availability, profile } = portfolio;

const rows = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: null },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/deepali-m-v-07-",
    href: contact.linkedin,
    icon: <LinkedinIcon className="size-4" />,
  },
  {
    label: "GitHub",
    value: "github.com/DeepaliGowda",
    href: contact.github,
    icon: <GithubIcon className="size-4" />,
  },
];

export function Contact() {
  return (
    <Section id="contact" divider labelledBy="contact-title">
      <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="06 / Contact"
            title={
              <>
                Let&apos;s build <em>something meaningful.</em>
              </>
            }
            description={contact.description}
          />

          {/* Compact professional information */}
          <dl className="scroll-reveal mt-10 grid max-w-2xl gap-x-8 gap-y-5 text-[0.9375rem] sm:grid-cols-3">
            <div className="sm:col-span-3">
              <dt className="eyebrow">Preferred roles</dt>
              <dd className="mt-1.5 text-ink">{contact.preferredRoles.join(" · ")}</dd>
            </div>
            <div>
              <dt className="eyebrow">Location</dt>
              <dd className="mt-1.5 text-ink">{profile.location}</dd>
            </div>
            <div>
              <dt className="eyebrow">Work preference</dt>
              <dd className="mt-1.5 text-ink">{profile.workPreferences}</dd>
            </div>
            <div>
              <dt className="eyebrow">Availability</dt>
              <dd className="mt-1.5 flex items-center gap-2 text-ink">
                <span aria-hidden className="size-2 rounded-full bg-[#4fa57a]" />
                {availability}
              </dd>
            </div>
            {contact.noticePeriod ? (
              <div>
                <dt className="eyebrow">Notice period</dt>
                <dd className="mt-1.5 text-ink">{contact.noticePeriod}</dd>
              </div>
            ) : null}
          </dl>

          <dl className="scroll-reveal mt-12 max-w-xl border-t border-line">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 border-b border-line py-2 sm:grid-cols-[7rem_1fr]"
              >
                <dt className="eyebrow">{row.label}</dt>
                <dd className="min-w-0">
                  <a
                    href={row.href}
                    {...(row.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-block break-words py-2 text-ink underline-offset-4 transition-colors hover:text-action hover:underline"
                  >
                    {row.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-10 lg:items-end">
          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <Button href={`mailto:${contact.email}`} arrow>
              Send Me an Email
            </Button>
            <Button href={contact.resumeUrl} variant="outline" download>
              Download Resume
            </Button>
            <CopyEmailButton email={contact.email} />
          </div>
          <Image
            src="/assets/contact/botanical.webp"
            alt=""
            width={900}
            height={1058}
            sizes="(min-width: 1024px) 380px, 260px"
            className="pointer-events-none h-auto w-[min(65%,16.25rem)] select-none opacity-95 lg:w-[23.75rem]"
          />
        </div>
      </div>
    </Section>
  );
}
