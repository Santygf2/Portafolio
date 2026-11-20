export type AvailabilityStatus = "available" | "open" | "unavailable";

export const profile = {
  name: "Santiago Grajales Franco",
  shortName: "Santiago Grajales",
  initials: "SG",
  email: "santiagogf135@gmail.com",
  location: {
    city: "Medellín",
    country: "Colombia",
  },

  /**
   * Controls the hero status badge. Change it to "open" or "unavailable"
   * without touching any component; the matching text lives in Hero.status.
   */
  availability: "available" as AvailabilityStatus,

  /**
   * Content for the TypeScript card in the hero. These values are facts about
   * the profile, not translations.
   */
  terminal: {
    role: "Full Stack Developer",
    location: "Medellín, CO",
    stack: ["Python", "Node.js", "Django"],
    learning: ["TypeScript", "Next.js"],
    openToWork: true,
  },
} as const;
