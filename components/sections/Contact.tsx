import { MapPin, Mail, Circle } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

const { contact } = portfolio;

export function Contact() {
  return (
    <Section id="contact" divider labelledBy="contact-title">
      <SectionHeading id="contact-title" title="Let's Work Together." description={contact.description} />

      <ul className="mt-6 flex flex-col gap-2 text-[0.9375rem] text-ink sm:flex-row sm:flex-wrap sm:gap-x-8">
        <li className="flex items-center gap-2">
          <MapPin className="size-4 text-accent" aria-hidden />
          {contact.location}
        </li>
        <li className="flex items-center gap-2">
          <Circle className="size-2.5 fill-[#4fa57a] text-[#4fa57a]" aria-hidden />
          {contact.status}
        </li>
        <li className="flex items-center gap-2">
          <Mail className="size-4 text-accent" aria-hidden />
          <span className="sr-only">Email: </span>
          <a href={`mailto:${contact.email}`} className="break-all">
            {contact.email}
          </a>
        </li>
      </ul>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Button href={`mailto:${contact.email}`} arrow>
          Get in Touch
        </Button>
        <Button href={contact.resumeUrl} variant="outline" download>
          Download Resume
        </Button>
        <Button href={contact.linkedin} variant="ghost">
          <LinkedinIcon className="size-4" /> LinkedIn
        </Button>
        <Button href={contact.github} variant="ghost">
          <GithubIcon className="size-4" /> GitHub
        </Button>
      </div>
    </Section>
  );
}
