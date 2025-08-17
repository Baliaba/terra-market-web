import type {
  ClientProfile,
  Delivery,
  FarmerProfile,
  Listing,
  Order,
  Payment,
  TransporterProfile,
  Vehicle,
} from "@/types";

// Minimal inline random ID generator
function randomId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function makeMoney(
  amount: number,
  currency: "XOF" | "EUR" | "USD" = "XOF"
) {
  return { amount, currency } as const;
}

export function makeFarmerProfile(
  partial: Partial<FarmerProfile> = {}
): FarmerProfile {
  const now = new Date().toISOString();
  return {
    id: randomId("farmer") as unknown as FarmerProfile["id"],
    displayName: partial.displayName ?? "Agriculteur Test",
    email: partial.email,
    phone: partial.phone,
    farms: [],
    certifications: [],
    documents: [],
    createdAt: now,
    updatedAt: now,
    ...partial,
  };
}

export function makeListing(partial: Partial<Listing> = {}): Listing {
  const now = new Date().toISOString();
  return {
    id: randomId("listing") as unknown as Listing["id"],
    farmerId:
      (partial as Partial<Listing>).farmerId ??
      (randomId("farmer") as unknown as Listing["farmerId"]),
    title: partial.title ?? "Tomates fraîches",
    category: partial.category ?? "vegetables",
    unit: partial.unit ?? "kg",
    pricePerUnit: partial.pricePerUnit ?? makeMoney(1000),
    availableQuantity: partial.availableQuantity ?? 100,
    status: partial.status ?? "PUBLISHED",
    createdAt: now,
    updatedAt: now,
    ...partial,
  };
}

export function makeClientProfile(
  partial: Partial<ClientProfile> = {}
): ClientProfile {
  const now = new Date().toISOString();
  return {
    id: randomId("client") as unknown as ClientProfile["id"],
    type: partial.type ?? "INDIVIDUAL",
    displayName: partial.displayName ?? "Client Test",
    createdAt: now,
    updatedAt: now,
    ...partial,
  } as ClientProfile;
}

export function makeTransporterProfile(
  partial: Partial<TransporterProfile> = {}
): TransporterProfile {
  const now = new Date().toISOString();
  return {
    id: randomId("transporter") as unknown as TransporterProfile["id"],
    kind: partial.kind ?? "INDIVIDUAL",
    displayName: partial.displayName ?? "Transporteur Test",
    vehicles: [],
    drivers: [],
    createdAt: now,
    updatedAt: now,
    ...partial,
  } as TransporterProfile;
}

export function makeVehicle(partial: Partial<Vehicle> = {}): Vehicle {
  const now = new Date().toISOString();
  return {
    id: randomId("vehicle") as unknown as Vehicle["id"],
    transporterId:
      (partial as Partial<Vehicle>).transporterId ??
      (randomId("transporter") as unknown as Vehicle["transporterId"]),
    type: partial.type ?? "pickup",
    plateNumber:
      partial.plateNumber ?? `AA-${Math.floor(Math.random() * 10000)}`,
    createdAt: now,
    updatedAt: now,
    ...partial,
  } as Vehicle;
}

export function makeOrder(partial: Partial<Order> = {}): Order {
  const now = new Date().toISOString();
  const items = partial.items ?? [
    {
      listingId: randomId(
        "listing"
      ) as unknown as Order["items"][number]["listingId"],
      title: "Tomates fraîches",
      unit: "kg",
      unitPrice: makeMoney(1000),
      quantity: 5,
      subtotal: makeMoney(5000),
    },
  ];
  return {
    id: randomId("order") as unknown as Order["id"],
    clientId:
      (partial as Partial<Order>).clientId ??
      (randomId("client") as unknown as Order["clientId"]),
    farmerId:
      (partial as Partial<Order>).farmerId ??
      (randomId("farmer") as unknown as Order["farmerId"]),
    items,
    status: partial.status ?? "PENDING",
    deliveryType: partial.deliveryType ?? "DELIVERY_BY_TRANSPORTER",
    totals: partial.totals ?? {
      itemsTotal: makeMoney(5000),
      platformCommission: makeMoney(200),
      deliveryFee: makeMoney(1000),
      grandTotal: makeMoney(6200),
    },
    createdAt: now,
    updatedAt: now,
    ...partial,
  } as Order;
}

export function makeDelivery(partial: Partial<Delivery> = {}): Delivery {
  const now = new Date().toISOString();
  return {
    id: randomId("delivery") as unknown as Delivery["id"],
    orderId:
      (partial as Partial<Delivery>).orderId ??
      (randomId("order") as unknown as Delivery["orderId"]),
    transporterId:
      (partial as Partial<Delivery>).transporterId ??
      (randomId("transporter") as unknown as Delivery["transporterId"]),
    pickupAddress: (partial as Partial<Delivery>).pickupAddress ?? {
      line1: "Ferme",
      city: "Dakar",
      countryCode: "SN",
    },
    dropoffAddress: (partial as Partial<Delivery>).dropoffAddress ?? {
      line1: "Client",
      city: "Dakar",
      countryCode: "SN",
    },
    status: partial.status ?? "SCHEDULED",
    deliveryFee: partial.deliveryFee ?? makeMoney(1000),
    createdAt: now,
    updatedAt: now,
    ...partial,
  } as Delivery;
}

export function makePayment(partial: Partial<Payment> = {}): Payment {
  const now = new Date().toISOString();
  return {
    id: randomId("payment") as unknown as Payment["id"],
    orderId:
      (partial as Partial<Payment>).orderId ??
      (randomId("order") as unknown as Payment["orderId"]),
    method: partial.method ?? "MOBILE_MONEY_ORANGE",
    status: partial.status ?? "PENDING",
    amount: partial.amount ?? makeMoney(6200),
    createdAt: now,
    updatedAt: now,
    ...partial,
  } as Payment;
}
