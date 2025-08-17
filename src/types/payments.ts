import type { Money, OrderId, PaymentId, TimeMetadata } from "./common";

export type PaymentMethod =
  | "MOBILE_MONEY_ORANGE"
  | "MOBILE_MONEY_MTN"
  | "CARD"
  | "CASH_ON_DELIVERY"
  | "BANK_TRANSFER";

export type PaymentStatus =
  | "PENDING"
  | "AUTHORIZED"
  | "CAPTURED"
  | "FAILED"
  | "REFUNDED"
  | "CANCELLED";

export interface Payment extends TimeMetadata {
  id: PaymentId;
  orderId: OrderId;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: Money;
  providerReference?: string; // External reference (transaction id)
  failureReason?: string;
  capturedAt?: string; // ISO 8601
}


