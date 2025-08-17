import { z } from "zod";
import { addressSchema, documentFileSchema, isoDateString } from "./common";

export const transporterKindSchema = z.union([z.literal("INDIVIDUAL"), z.literal("COMPANY")]);

export const vehicleTypeSchema = z.union([
  z.literal("bike"),
  z.literal("motorbike"),
  z.literal("car"),
  z.literal("van"),
  z.literal("pickup"),
  z.literal("truck_small"),
  z.literal("truck_large"),
  z.literal("refrigerated_truck"),
]);

export const vehicleSchema = z.object({
  id: z.string(),
  transporterId: z.string(),
  type: vehicleTypeSchema,
  brand: z.string().optional(),
  model: z.string().optional(),
  plateNumber: z.string(),
  capacityKg: z.number().positive().optional(),
  volumeM3: z.number().positive().optional(),
  refrigerated: z.boolean().optional(),
  documents: z.array(documentFileSchema).optional(),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});

export const driverSchema = z.object({
  id: z.string(),
  transporterId: z.string(),
  name: z.string().min(1),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  licenseNumber: z.string().optional(),
  licenseCategories: z.array(z.string()).optional(),
  documents: z.array(documentFileSchema).optional(),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});

export const transporterProfileSchema = z.object({
  id: z.string(),
  kind: transporterKindSchema,
  displayName: z.string().min(1),
  logoUrl: z.string().url().optional(),
  address: addressSchema.optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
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
  vehicles: z.array(vehicleSchema).optional(),
  drivers: z.array(driverSchema).optional(),
  serviceAreas: z.array(z.string()).optional(),
  refrigeratedCapability: z.boolean().optional(),
  maxLoadKg: z.number().positive().optional(),
  availabilityNotes: z.string().optional(),
  ratingAverage: z.number().min(0).max(5).optional(),
  ratingCount: z.number().int().nonnegative().optional(),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});


