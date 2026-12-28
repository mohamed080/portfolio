import { z } from "zod";

// Shared by the contact form (client) and /api/contact (server).
// Error messages are translation keys under contact.form.errors.*
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "name_min" })
    .max(100, { error: "too_long" }),
  email: z
    .email({ error: "email_invalid" })
    .max(200, { error: "too_long" }),
  subject: z
    .string()
    .trim()
    .min(3, { error: "subject_min" })
    .max(150, { error: "too_long" }),
  message: z
    .string()
    .trim()
    .min(10, { error: "message_min" })
    .max(5000, { error: "too_long" }),
});

export type ContactFormData = z.infer<typeof contactSchema>;

// Spam protection: a hidden field humans never fill, and a minimum time
// between the form appearing and being submitted.
export const HONEYPOT_FIELD = "website";
export const MIN_FILL_TIME_MS = 3000;
