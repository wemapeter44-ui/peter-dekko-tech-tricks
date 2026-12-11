import { z } from "zod";

// Accepts Kenyan numbers such as 0712 345 678 or +254 712 345 678, spaces and dashes allowed
const phonePattern = /^(\+?254|0)[17]\d{8}$/;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(120),
  email: z.string().trim().email("Enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((value) => value === "" || phonePattern.test(value.replace(/[\s-]/g, "")), {
      message: "Enter a valid Kenyan phone number",
    })
    .optional()
    .or(z.literal("")),
  service: z.string().trim().max(80).optional().or(z.literal("")),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  timeline: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Message is too short").max(5000),
  // Honeypot: real users never fill this in. Any value means a bot submitted the form.
  website: z.string().max(0, "Invalid submission").optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;