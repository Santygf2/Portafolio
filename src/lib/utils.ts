/**
 * Tiny class-name joiner. Keeps the bundle free of `clsx`/`tailwind-merge`.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}
