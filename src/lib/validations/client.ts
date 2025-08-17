import { z } from "zod";
import { addressSchema, isoDateString } from "./common";

export const accountTypeSchema = z.union([
  z.literal("INDIVIDUAL"),
  z.literal("COMPANY"),
  z.literal("COOPERATIVE"),
]);

export const clientProfileSchema = z.object({
  id: z.string(),
  type: accountTypeSchema,
  displayName: z.string().min(1),
  avatarUrl: z.string().url().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  billingAddress: addressSchema.optional(),
  shippingAddress: addressSchema.optional(),
  organization: z
    .object({
      legalName: z.string(),
      registrationNumber: z.string().optional(),
      taxId: z.string().optional(),
      contactPerson: z
        .object({ firstName: z.string().min(1), lastName: z.string().min(1) })
        .optional(),
    })
    .optional(),
  preferredLanguages: z.array(z.union([z.literal("fr"), z.literal("en")])).optional(),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});


