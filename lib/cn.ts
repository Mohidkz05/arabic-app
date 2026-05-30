import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names intelligently. `clsx` handles conditional/array/object
 * inputs; `twMerge` resolves conflicting Tailwind utilities so the *last* one
 * wins (e.g. cn("px-3", "px-5") → "px-5"). Every UI component uses this, which
 * is what lets callers override styles by passing `className` without fighting
 * specificity.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
