import type {
  ClientId,
  DeliveryId,
  FarmerId,
  RatingValue,
  ReviewId,
  TimeMetadata,
  TransporterId,
} from "./common";

export interface ReviewBase extends TimeMetadata {
  id: ReviewId;
  authorClientId: ClientId;
  rating: RatingValue;
  comment?: string;
}

export interface FarmerReview extends ReviewBase {
  farmerId: FarmerId;
  contextDeliveryId?: DeliveryId;
}

export interface TransporterReview extends ReviewBase {
  transporterId: TransporterId;
  contextDeliveryId?: DeliveryId;
}


