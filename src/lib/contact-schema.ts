import { z } from "zod";

/**
 * Shared by the client and the Route Handler.
 * Messages are keys resolved from `Contact.form.validation` in messages/*.json.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "nameRequired")
    .max(80, "nameTooLong"),
  email: z
    .string()
    .trim()
    .min(1, "emailRequired")
    .email("emailInvalid")
    .max(254, "emailInvalid"),
  message: z
    .string()
    .trim()
    .min(1, "messageRequired")
    .min(10, "messageTooShort")
    .max(2000, "messageTooLong"),
});

export const contactRequestSchema = contactSchema.extend({
  /** Honeypot: bots fill it; humans never see it. */
  website: z.string().optional(),
  locale: z.enum(["es", "en"]).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactRequest = z.infer<typeof contactRequestSchema>;
