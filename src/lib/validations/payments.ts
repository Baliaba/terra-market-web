import { z } from "zod";
import { isoDateString, moneySchema } from "./common";

export const paymentMethodSchema = z.union([
  z.literal("MOBILE_MONEY_ORANGE"),
  z.literal("MOBILE_MONEY_MTN"),
  z.literal("CARD"),
  z.literal("CASH_ON_DELIVERY"),
  z.literal("BANK_TRANSFER"),
]);

export const paymentStatusSchema = z.union([
  z.literal("PENDING"),
  z.literal("AUTHORIZED"),
  z.literal("CAPTURED"),
  z.literal("FAILED"),
  z.literal("REFUNDED"),
  z.literal("CANCELLED"),
]);

export const paymentSchema = z.object({
  id: z.string(),
  orderId: z.string(),
  method: paymentMethodSchema,
  status: paymentStatusSchema,
  amount: moneySchema,
  providerReference: z.string().optional(),
  failureReason: z.string().optional(),
  capturedAt: isoDateString.optional(),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});


