import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  practiceName: z.string().optional(),
  specialty: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  botcheck: z.union([z.boolean(), z.string()]).optional(),
});

export const careersSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  position: z.string().min(2, 'Position is required'),
  coverNote: z.string().max(500).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type CareersInput = z.infer<typeof careersSchema>;
