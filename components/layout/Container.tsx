import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

type ContainerProps<T extends ElementType> = {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/**
 * Centres content at ~1280px with responsive gutters
 * (20–24px mobile, 32–48px tablet, 64–96px desktop).
 */
export function Container<T extends ElementType = "div">({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[calc(var(--content-max)+2*var(--gutter))] px-gutter",
        className,
      )}
      {...props}
    />
  );
}
