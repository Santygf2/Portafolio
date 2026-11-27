import { TODO } from "@/lib/placeholders";

export type TimelineKind = "education" | "work";

/**
 * ISO date strings are formatted per locale by the UI.
 * When the real dates are unknown, the `TODO` placeholder is used instead of
 * inventing them.
 */
export type TimelinePeriod =
  | {
      start: string;
      end: string;
      /** Practices show exact days; the study stage only needs month/year. */
      precision?: "day" | "month";
    }
  | typeof TODO;

export type TimelineItem = {
  id: string;
  kind: TimelineKind;
  /** "SENA" when known; [TODO] when the company name is pending. */
  organization: string;
  period: TimelinePeriod;
};

/**
 * Titles, descriptions and tags live in messages under
 * `Experience.items.<id>`. Order here is the order shown on the timeline.
 */
export const timeline: TimelineItem[] = [
  {
    id: "practices",
    kind: "education",
    organization: "Distrito Oriental SAS",
    period: { start: "2026-11-11", end: "2027-05-20", precision: "day" },
  },
  {
    id: "sena",
    kind: "education",
    organization: "SENA",
    period: { start: "2025-02-01", end: "2027-05-20", precision: "month" },
  },
  {
    id: "clothing",
    kind: "work",
    organization: "Estilo Único",
    period: { start: "2024-02-01", end: "2024-11-30", precision: "month" },
  },
  {
    id: "mattress",
    kind: "work",
    organization: "Colchones Primavera",
    period: { start: "2022-11-01", end: "2023-09-30", precision: "month" },
  },
];
