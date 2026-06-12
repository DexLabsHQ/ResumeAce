/**
 * utils/cn.ts
 * Classname utility — merges Tailwind classes safely.
 * Similar to clsx but lightweight for Phase 1.
 */

/**
 * Merges multiple class strings, filtering out falsy values.
 * Usage: cn("base-class", condition && "conditional-class", "another")
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formats a number as Indian Rupees string.
 * Usage: formatINR(149) → "₹149"
 */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
