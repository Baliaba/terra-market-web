/**
 * Common foundational types and enums shared across TerraMarket domains.
 */

// Branded identifiers for stronger typing across entities
export type BrandedId<Brand extends string> = string & { readonly __brand: Brand };

export type FarmerId = BrandedId<"FarmerId">;
export type TransporterId = BrandedId<"TransporterId">;
export type ClientId = BrandedId<"ClientId">;
export type ListingId = BrandedId<"ListingId">;
export type OrderId = BrandedId<"OrderId">;
export type DeliveryId = BrandedId<"DeliveryId">;
export type PaymentId = BrandedId<"PaymentId">;
export type VehicleId = BrandedId<"VehicleId">;
export type DriverId = BrandedId<"DriverId">;
export type NotificationId = BrandedId<"NotificationId">;
export type ReviewId = BrandedId<"ReviewId">;

export interface TimeMetadata {
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  region?: string; // state/province/region
  postalCode?: string;
  countryCode: string; // ISO 3166-1 alpha-2 (e.g., "FR", "SN")
  geo?: GeoPoint;
}

export interface ContactInfo {
  email?: string;
  phone?: string;
  whatsapp?: string;
  website?: string;
}

export type LanguageCode = "fr" | "en";

export type Currency = "XOF" | "EUR" | "USD";

export interface Money {
  amount: number; // Minor units not enforced; treat as decimal for dev
  currency: Currency;
}

export type UnitOfMeasure =
  | "kg"
  | "tonne"
  | "piece"
  | "crate"
  | "bag"
  | "litre";

export interface DocumentFile {
  id: string;
  url: string;
  name: string;
  mimeType?: string;
  uploadedAt: string; // ISO 8601
}

export type AccountRole = "FARMER" | "TRANSPORTER" | "CLIENT" | "ADMIN";

export type AccountType = "INDIVIDUAL" | "COMPANY" | "COOPERATIVE";

export interface PersonName {
  firstName: string;
  lastName: string;
}

export interface OrganizationInfo {
  legalName: string;
  registrationNumber?: string;
  taxId?: string;
  contactPerson?: PersonName;
}

export interface AvailabilityWindow {
  start: string; // ISO 8601
  end?: string; // ISO 8601
}

export type RatingValue = 1 | 2 | 3 | 4 | 5;

export type CertificationType = "BIO" | "GLOBALGAP" | "FAIRTRADE" | "OTHER";

export interface Certification {
  type: CertificationType;
  issuer?: string;
  issuedAt?: string; // ISO 8601
  expiresAt?: string; // ISO 8601
  details?: string; // for OTHER or free text
}

// Product taxonomy (basic MVP; can be refined later)
export type ProductCategory =
  | "fruits"
  | "vegetables"
  | "grains"
  | "legumes"
  | "dairy"
  | "meat"
  | "fish"
  | "herbs"
  | "other";


