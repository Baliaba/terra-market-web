import type {
  Address,
  ClientId,
  DeliveryId,
  FarmerId,
  ListingId,
  Money,
  OrderId,
  TimeMetadata,
  TransporterId,
  UnitOfMeasure,
} from "./common";

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "READY_FOR_PICKUP"
  | "IN_DELIVERY"
  | "DELIVERED"
  | "RETURN_REQUESTED"
  | "RETURNED";

export type DeliveryType =
  | "PICKUP_BY_CLIENT" // client récupère
  | "DELIVERY_BY_TRANSPORTER" // via transporteur
  | "GROUPED_DELIVERY"; // tournée groupée

export interface OrderItem {
  listingId: ListingId;
  title: string;
  unit: UnitOfMeasure;
  unitPrice: Money;
  quantity: number;
  subtotal: Money; // unitPrice * quantity
}

export interface Order extends TimeMetadata {
  id: OrderId;
  clientId: ClientId;
  farmerId: FarmerId;
  items: OrderItem[];
  status: OrderStatus;
  deliveryType: DeliveryType;
  deliveryAddress?: Address; // required if delivery
  pickupAddress?: Address; // farm address if pickup
  transporterId?: TransporterId;
  deliveryId?: DeliveryId;
  notes?: string;
  totals: {
    itemsTotal: Money;
    platformCommission: Money; // 3-5%
    deliveryFee: Money;
    grandTotal: Money;
  };
}


