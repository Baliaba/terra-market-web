import { z } from "zod";
import { isoDateString } from "./common";

export const ratingValueSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
]);

export const reviewBaseSchema = z.object({
  id: z.string(),
  authorClientId: z.string(),
  rating: ratingValueSchema,
  comment: z.string().optional(),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});

export const farmerReviewSchema = reviewBaseSchema.extend({
  farmerId: z.string(),
  contextDeliveryId: z.string().optional(),
});

export const transporterReviewSchema = reviewBaseSchema.extend({
  transporterId: z.string(),
  contextDeliveryId: z.string().optional(),
});


