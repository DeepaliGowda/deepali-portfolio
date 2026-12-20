import type { Metadata } from "next";
import { DesignSystemPreview } from "@/components/preview/DesignSystemPreview";

// TEMPORARY: Phase 1 design-system reference. Remove before launch.
export const metadata: Metadata = {
  title: "Design system preview",
  robots: { index: false },
};

export default function DesignSystemPage() {
  return <DesignSystemPreview />;
}
