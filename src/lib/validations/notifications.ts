import { z } from "zod";
import { isoDateString } from "./common";

export const accountRoleSchema = z.union([
  z.literal("FARMER"),
  z.literal("TRANSPORTER"),
  z.literal("CLIENT"),
  z.literal("ADMIN"),
]);

export const notificationChannelSchema = z.union([
  z.literal("IN_APP"),
  z.literal("EMAIL"),
  z.literal("SMS"),
  z.literal("WHATSAPP"),
  z.literal("PUSH"),
]);

export const notificationTypeSchema = z.union([
  z.literal("ORDER_PLACED"),
  z.literal("ORDER_CONFIRMED"),
  z.literal("ORDER_CANCELLED"),
  z.literal("DELIVERY_ASSIGNED"),
  z.literal("DELIVERY_IN_TRANSIT"),
  z.literal("DELIVERY_DELIVERED"),
  z.literal("PAYMENT_AUTHORIZED"),
  z.literal("PAYMENT_CAPTURED"),
  z.literal("PAYMENT_FAILED"),
  z.literal("GENERIC"),
]);

export const notificationSchema = z.object({
  id: z.string(),
  type: notificationTypeSchema,
  channel: notificationChannelSchema,
  title: z.string(),
  body: z.string().optional(),
  read: z.boolean(),
  recipient: z.object({
    role: accountRoleSchema,
    id: z.string(),
  }),
  context: z
    .object({
      orderId: z.string().optional(),
      deliveryId: z.string().optional(),
    })
    .optional(),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});


