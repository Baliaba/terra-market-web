import { z } from "zod";
import { addressSchema, isoDateString, moneySchema, unitOfMeasureSchema } from "./common";

export const orderStatusSchema = z.union([
  z.literal("PENDING"),
  z.literal("CONFIRMED"),
  z.literal("CANCELLED"),
  z.literal("READY_FOR_PICKUP"),
  z.literal("IN_DELIVERY"),
  z.literal("DELIVERED"),
  z.literal("RETURN_REQUESTED"),
  z.literal("RETURNED"),
]);

export const deliveryTypeSchema = z.union([
  z.literal("PICKUP_BY_CLIENT"),
  z.literal("DELIVERY_BY_TRANSPORTER"),
  z.literal("GROUPED_DELIVERY"),
]);

export const orderItemSchema = z.object({
  listingId: z.string(),
  title: z.string(),
  unit: unitOfMeasureSchema,
  unitPrice: moneySchema,
  quantity: z.number().positive(),
  subtotal: moneySchema,
});

export const orderSchema = z.object({
  id: z.string(),
  clientId: z.string(),
  farmerId: z.string(),
  items: z.array(orderItemSchema).min(1),
  status: orderStatusSchema,
  deliveryType: deliveryTypeSchema,
  deliveryAddress: addressSchema.optional(),
  pickupAddress: addressSchema.optional(),
  transporterId: z.string().optional(),
  deliveryId: z.string().optional(),
  notes: z.string().optional(),
  totals: z.object({
    itemsTotal: moneySchema,
    platformCommission: moneySchema,
    deliveryFee: moneySchema,
    grandTotal: moneySchema,
  }),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});


