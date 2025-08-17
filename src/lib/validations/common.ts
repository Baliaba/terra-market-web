import { z } from "zod";

export const isoDateString = z
  .string()
  .refine((v) => !Number.isNaN(Date.parse(v)), { message: "Invalid ISO date" });

export const geoPointSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

export const addressSchema = z.object({
  line1: z.string().min(1),
  line2: z.string().optional(),
  city: z.string().min(1),
  region: z.string().optional(),
  postalCode: z.string().optional(),
  countryCode: z.string().length(2),
  geo: geoPointSchema.optional(),
});

export const contactInfoSchema = z.object({
  email: z.string().email().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  website: z.string().url().optional(),
});

export const languageCodeSchema = z.union([z.literal("fr"), z.literal("en")]);

export const currencySchema = z.union([
  z.literal("XOF"),
  z.literal("EUR"),
  z.literal("USD"),
]);

export const moneySchema = z.object({
  amount: z.number().nonnegative(),
  currency: currencySchema,
});

export const unitOfMeasureSchema = z.union([
  z.literal("kg"),
  z.literal("tonne"),
  z.literal("piece"),
  z.literal("crate"),
  z.literal("bag"),
  z.literal("litre"),
]);

export const certificationSchema = z.object({
  type: z.union([
    z.literal("BIO"),
    z.literal("GLOBALGAP"),
    z.literal("FAIRTRADE"),
    z.literal("OTHER"),
  ]),
  issuer: z.string().optional(),
  issuedAt: isoDateString.optional(),
  expiresAt: isoDateString.optional(),
  details: z.string().optional(),
});

export const documentFileSchema = z.object({
  id: z.string(),
  url: z.string().url(),
  name: z.string(),
  mimeType: z.string().optional(),
  uploadedAt: isoDateString,
});

export const productCategorySchema = z.union([
  z.literal("fruits"),
  z.literal("vegetables"),
  z.literal("grains"),
  z.literal("legumes"),
  z.literal("dairy"),
  z.literal("meat"),
  z.literal("fish"),
  z.literal("herbs"),
  z.literal("other"),
]);


