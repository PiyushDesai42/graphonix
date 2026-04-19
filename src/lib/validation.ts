import { z } from "zod";

export const productCategoryEnum = z.enum(["graphene", "cno", "functionalized"]);

export const productInputSchema = z.object({
  slug: z
    .string()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase, numbers, and dashes"),
  name: z.string().min(2).max(120),
  category: productCategoryEnum,
  description: z.string().min(10).max(4000),
  purity: z.string().max(60).optional().nullable(),
  size: z.string().max(120).optional().nullable(),
  amazonUrl: z.string().url().optional().nullable().or(z.literal("")),
  imageUrl: z.string().url().optional().nullable().or(z.literal("")),
  specs: z.record(z.string(), z.string()).default({}),
  featured: z.boolean().default(false),
});

export type ProductInput = z.infer<typeof productInputSchema>;

export const contactInputSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  company: z.string().max(200).optional().nullable(),
  subject: z.string().min(2).max(200),
  message: z.string().min(10).max(4000),
});

export type ContactInput = z.infer<typeof contactInputSchema>;
