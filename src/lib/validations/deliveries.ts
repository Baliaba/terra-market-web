import { z } from "zod";
import { addressSchema, geoPointSchema, isoDateString, moneySchema } from "./common";

export const deliveryStatusSchema = z.union([
  z.literal("SCHEDULED"),
  z.literal("ASSIGNED"),
  z.literal("PICKED_UP"),
  z.literal("IN_TRANSIT"),
  z.literal("DELIVERED"),
  z.literal("FAILED"),
  z.literal("CANCELLED"),
]);

export const deliveryTrackingPointSchema = z.object({
  time: isoDateString,
  location: geoPointSchema,
  statusNote: z.string().optional(),
});

export const deliverySchema = z.object({
  id: z.string(),
  orderId: z.string(),
  transporterId: z.string(),
  driverId: z.string().optional(),
  vehicleId: z.string().optional(),
  pickupAddress: addressSchema,
  dropoffAddress: addressSchema,
  scheduledAt: isoDateString.optional(),
  status: deliveryStatusSchema,
  tracking: z.array(deliveryTrackingPointSchema).optional(),
  proofOfDeliveryUrl: z.string().url().optional(),
  deliveryFee: moneySchema,
  createdAt: isoDateString,
  updatedAt: isoDateString,
});


