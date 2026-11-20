/**
 * A value that the site owner must replace. Keeping it as a shared constant
 * lets components detect placeholders and render them as pending data.
 */
export const TODO = "[TODO]" as const;

export type Todo = typeof TODO;

export function isTodo(value: unknown): value is Todo {
  return value === TODO;
}
