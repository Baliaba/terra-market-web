import { z } from "zod";
import {
  addressSchema,
  certificationSchema,
  documentFileSchema,
  isoDateString,
  moneySchema,
  productCategorySchema,
  unitOfMeasureSchema,
} from "./common";

export const farmSchema = z.object({
  id: z.string(),
  farmerId: z.string(),
  name: z.string().min(1),
  address: addressSchema,
  sizeHectares: z.number().positive().optional(),
  certifications: z.array(certificationSchema).optional(),
  photos: z.array(z.string().url()).optional(),
  description: z.string().optional(),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});

export const listingStatusSchema = z.union([
  z.literal("DRAFT"),
  z.literal("PUBLISHED"),
  z.literal("PAUSED"),
  z.literal("SOLD_OUT"),
  z.literal("ARCHIVED"),
]);

export const listingSchema = z.object({
  id: z.string(),
  farmerId: z.string(),
  farmId: z.string().optional(),
  title: z.string().min(1),
  category: productCategorySchema,
  variety: z.string().optional(),
  description: z.string().optional(),
  unit: unitOfMeasureSchema,
  pricePerUnit: moneySchema,
  availableQuantity: z.number().nonnegative(),
  minOrderQuantity: z.number().positive().optional(),
  harvestDate: isoDateString.optional(),
  photos: z.array(z.string().url()).optional(),
  status: listingStatusSchema,
  createdAt: isoDateString,
  updatedAt: isoDateString,
});

export const farmerProfileSchema = z.object({
  id: z.string(),
  displayName: z.string().min(1),
  avatarUrl: z.string().url().optional(),
  bio: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  address: addressSchema.optional(),
  certifications: z.array(certificationSchema).optional(),
  documents: z.array(documentFileSchema).optional(),
  farms: z.array(farmSchema).optional(),
  availability: z
    .array(
      z.object({
        start: isoDateString,
        end: isoDateString.optional(),
      })
    )
    .optional(),
  preferredLanguages: z.array(z.union([z.literal("fr"), z.literal("en")])).optional(),
  ratingAverage: z.number().min(0).max(5).optional(),
  ratingCount: z.number().int().nonnegative().optional(),
  followers: z.array(z.string()).optional(),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});


