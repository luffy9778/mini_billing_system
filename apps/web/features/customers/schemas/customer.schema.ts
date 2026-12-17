
import { z } from "zod";

export const customerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name cannot exceed 100 characters"),

    email: z
        .string()
        .trim()
        .email("Enter a valid email address"),

    phone: z
        .string()
        .trim()
        .optional(),
});

export type CustomerFormData = z.infer<typeof customerSchema>;
