import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { DeviceFrame } from "./DeviceFrame";

type ProjectPhoneProps = {
  /** Illustrative React interface. Content starts below the status bar (≈ 46px). */
  children?: ReactNode;
  /** Or a static screenshot (9:19.5). Takes precedence over children. */
  image?: { src: string; alt: string };
  /** Position/scale inside a showcase's 640 × 420 design box. */
  style?: CSSProperties;
  className?: string;
};

/**
 * Static (non-interactive) phone for project showcases — a DeviceFrame holding
 * either a screenshot or an illustrative interface. The interactive hero demo
 * is `PhoneMockup`.
 */
export function ProjectPhone({ children, image, style, className }: ProjectPhoneProps) {
  return (
    <div className={className} style={{ position: "absolute", transformOrigin: "0 0", ...style }}>
      <DeviceFrame>
        {image ? (
          <Image src={image.src} alt={image.alt} fill sizes="280px" className="object-cover" />
        ) : (
          children
        )}
      </DeviceFrame>
    </div>
  );
}
