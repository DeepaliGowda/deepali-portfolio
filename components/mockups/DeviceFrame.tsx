import { BatteryFull, Signal, Wifi } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./device.css";

type DeviceFrameProps = {
  /** Screen content. It is laid out as a flex column below the status bar. */
  children: ReactNode;
  className?: string;
  /** Clock text shown in the status bar. */
  time?: string;
};

/**
 * Presentational smartphone frame: metal rim, thin bezel, dynamic island,
 * status bar and home indicator. Design size is 300 × 616 px (≈ 9:19.5).
 * Scale it from the outside with `transform: scale()`.
 */
export function DeviceFrame({ children, className, time = "9:41" }: DeviceFrameProps) {
  return (
    <div className={cn("device", className)}>
      <span className="device-btn vol-up" aria-hidden />
      <span className="device-btn vol-down" aria-hidden />
      <div className="device-bezel">
        <div className="device-screen">
          <span className="device-island" aria-hidden />

          <div
            aria-hidden
            className="absolute inset-x-0 top-0 z-20 flex h-[46px] items-center justify-between px-[26px] pt-[3px] text-[12px] font-semibold"
          >
            <span>{time}</span>
            <span className="flex items-center gap-1">
              <Signal className="size-3" strokeWidth={2.5} />
              <Wifi className="size-3" strokeWidth={2.5} />
              <BatteryFull className="size-[15px]" strokeWidth={2} />
            </span>
          </div>

          {children}

          <span className="device-home-indicator" aria-hidden />
        </div>
      </div>
    </div>
  );
}
