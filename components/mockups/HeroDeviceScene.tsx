import Image from "next/image";
import { FloatingTilt } from "./FloatingTilt";
import { PhoneMockup } from "./PhoneMockup";
import "./device.css";

/**
 * Hero composition: lavender leaves → stone pedestal → interactive phone.
 * Theme-specific pedestals are both rendered and swapped with CSS (`dark:`),
 * which avoids hydration mismatches and any flash on theme change.
 */
export function HeroDeviceScene() {
  const pedestalSizes = "(min-width: 1280px) 520px, (min-width: 768px) 480px, 420px";

  return (
    <figure className="m-0">
      <div className="hero-scene">
        <Image
          src="/assets/hero/lavender-shape.webp"
          alt=""
          width={1100}
          height={733}
          sizes="(min-width: 768px) 560px, 450px"
          className="scene-leaves h-auto select-none"
          draggable={false}
        />

        <span className="scene-floor-shadow" aria-hidden />

        <div className="scene-pedestal" aria-hidden>
          <Image
            src="/assets/hero/stone-pedestal-light.webp"
            alt=""
            width={1300}
            height={433}
            sizes={pedestalSizes}
            className="h-auto w-full select-none dark:hidden"
            draggable={false}
          />
          <Image
            src="/assets/hero/stone-pedestal-dark.webp"
            alt=""
            width={1300}
            height={433}
            sizes={pedestalSizes}
            className="hidden h-auto w-full select-none dark:block"
            draggable={false}
          />
        </div>

        <span className="scene-contact-shadow" aria-hidden />

        <div
          className="scene-phone"
          role="group"
          aria-label="Interactive demo of a banking app. Illustrative, with fictional data."
        >
          <FloatingTilt>
            <PhoneMockup />
          </FloatingTilt>
        </div>
      </div>

      <figcaption className="eyebrow mt-3 text-center">
        Illustrative demo · fictional data
      </figcaption>
    </figure>
  );
}
