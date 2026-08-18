// src/lib/schemas.ts
//
// Zod schemas mirror the shapes in types/document.ts. Kept separate from
// the types file because these are runtime validators (form input), not
// the canonical data model — the store is the source of truth for shape,
// these just gate what's allowed to reach it from user input.

import { z } from 'zod';

export const businessDetailsSchema = z.object({
  name: z.string().min(1, 'Business name is required'),
  logoDataUri: z.string().optional(),
  contactPerson: z.string().optional(),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
  website: z.string().optional(),
  address: z.string().optional(),
  taxId: z.string().optional(),
});

export const clientDetailsSchema = z.object({
  companyName: z.string().min(1, 'Client name is required'),
  contactPerson: z.string().min(1, 'Contact person is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
  address: z.string().optional(),
  taxId: z.string().optional(),
});

export const pricingItemSchema = z.object({
  id: z.string(),
  description: z.string().min(1, 'Description is required'),
  quantity: z.number().min(0.01, 'Must be greater than 0'),
  unit: z.string().optional(),
  rate: z.number().min(0, 'Rate cannot be negative'),
});

export const notesSchema = z.object({
  text: z.string().optional(),
  paymentTerms: z.string().optional(),
});

export type BusinessDetailsFormValues = z.infer<typeof businessDetailsSchema>;
export type ClientDetailsFormValues = z.infer<typeof clientDetailsSchema>;
export type PricingItemFormValues = z.infer<typeof pricingItemSchema>;
export type NotesFormValues = z.infer<typeof notesSchema>;
