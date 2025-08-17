import type {
  AccountRole,
  DeliveryId,
  NotificationId,
  OrderId,
  TimeMetadata,
} from "./common";

export type NotificationChannel = "IN_APP" | "EMAIL" | "SMS" | "WHATSAPP" | "PUSH";

export type NotificationType =
  | "ORDER_PLACED"
  | "ORDER_CONFIRMED"
  | "ORDER_CANCELLED"
  | "DELIVERY_ASSIGNED"
  | "DELIVERY_IN_TRANSIT"
  | "DELIVERY_DELIVERED"
  | "PAYMENT_AUTHORIZED"
  | "PAYMENT_CAPTURED"
  | "PAYMENT_FAILED"
  | "GENERIC";

export interface Notification extends TimeMetadata {
  id: NotificationId;
  type: NotificationType;
  channel: NotificationChannel;
  title: string;
  body?: string;
  read: boolean;
  recipient: {
    role: AccountRole;
    id: string; // actual entity id per role
  };
  context?: {
    orderId?: OrderId;
    deliveryId?: DeliveryId;
  };
}


