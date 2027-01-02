import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

type Common = {
  variant?: Variant;
  /** Append the ↗ arrow used in the reference. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string } & Omit<
    ComponentPropsWithoutRef<"a">,
    keyof Common | "href"
  >;
type AsButton = Common & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    keyof Common
  >;

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", arrow, className, children, ...rest } = props;
  const classes = cn("btn", `btn-${variant}`, className);
  const content = (
    <>
      {children}
      {arrow ? <ArrowUpRight className="size-3.5" aria-hidden /> : null}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as Omit<AsLink, keyof Common>;
    // Files (downloads / PDFs) are plain anchors: next/link would try to prefetch them as routes.
    if (anchorProps.download !== undefined || /\.pdf($|\?)/i.test(href)) {
      return (
        // target=_blank: iOS Safari ignores `download` and would replace the page with the PDF.
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...anchorProps}>
          {content}
        </a>
      );
    }
    if (/^(https?:)?\/\//.test(href)) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { type, ...buttonProps } = rest as Omit<AsButton, keyof Common>;
  return (
    <button type={type ?? "button"} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
