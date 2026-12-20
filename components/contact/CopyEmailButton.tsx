"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Status = "idle" | "copied" | "failed";

/** Copies the address to the clipboard and only reports success once the browser confirms it. */
export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    timer.current = setTimeout(() => setStatus("idle"), 2400);
  }

  return (
    <>
      <button type="button" onClick={copy} className={cn("btn btn-ghost", className)}>
        {status === "copied" ? (
          <Check className="size-4" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
        {status === "copied" ? "Copied" : status === "failed" ? "Copy unavailable" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {status === "copied"
          ? "Email address copied to clipboard"
          : status === "failed"
            ? "Could not copy. Please select the address and copy it manually."
            : ""}
      </span>
    </>
  );
}
