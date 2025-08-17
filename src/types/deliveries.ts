import type {
  Address,
  DeliveryId,
  DriverId,
  GeoPoint,
  Money,
  OrderId,
  TimeMetadata,
  TransporterId,
  VehicleId,
} from "./common";

export type DeliveryStatus =
  | "SCHEDULED"
  | "ASSIGNED"
  | "PICKED_UP"
  | "IN_TRANSIT"
  | "DELIVERED"
  | "FAILED"
  | "CANCELLED";

export interface DeliveryTrackingPoint {
  time: string; // ISO 8601
  location: GeoPoint;
  statusNote?: string;
}

export interface Delivery extends TimeMetadata {
  id: DeliveryId;
  orderId: OrderId;
  transporterId: TransporterId;
  driverId?: DriverId;
  vehicleId?: VehicleId;
  pickupAddress: Address;
  dropoffAddress: Address;
  scheduledAt?: string; // ISO 8601
  status: DeliveryStatus;
  tracking?: DeliveryTrackingPoint[];
  proofOfDeliveryUrl?: string; // signed photo/doc
  deliveryFee: Money;
}


