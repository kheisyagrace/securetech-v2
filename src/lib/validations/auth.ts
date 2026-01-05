import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().email("Please enter a valid academic or institutional email."),
    password: z.string().min(8, "Password must be at least 8 characters."),
});

export const registerSchema = z.object({
    full_name: z.string().min(2, "Full name must be at least 2 characters."),
    affiliation: z.string().optional(),
    email: z.string().email("Please enter a valid academic or institutional email."),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters.")
        .regex(/[A-Z]/, "Must contain at least one uppercase letter.")
        .regex(/[0-9]/, "Must contain at least one number.")
        .regex(/[^A-Za-z0-9]/, "Must contain at least one special character."),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
