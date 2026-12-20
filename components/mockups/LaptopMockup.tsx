import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./device.css";

type LaptopMockupProps = {
  /** Illustrative React interface, laid out for a 576 × 360 screen. */
  children?: ReactNode;
  /** Or a static screenshot (16:10). Takes precedence over children. */
  image?: { src: string; alt: string };
  className?: string;
};

/** Presentational laptop frame (design size 640 × 400). Scale it from outside. */
export function LaptopMockup({ children, image, className }: LaptopMockupProps) {
  return (
    <div className={cn("laptop", className)}>
      <div className="laptop-lid">
        <div className="laptop-bezel">
          <div className="laptop-screen">
            {image ? (
              <Image src={image.src} alt={image.alt} fill sizes="576px" className="object-cover" />
            ) : (
              children
            )}
          </div>
        </div>
      </div>
      <div className="laptop-base" aria-hidden />
    </div>
  );
}
