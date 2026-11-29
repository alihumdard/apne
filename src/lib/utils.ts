import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names, resolving conflicting Tailwind utilities so that classes
 * passed by a caller win over a component's own defaults.
 *
 * This must stay `twMerge(clsx(...))`: variant-based primitives in
 * `components/ui` rely on it. A plain join would emit both `bg-primary` and
 * `bg-white` and let CSS source order decide, which looks like a Tailwind bug.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
