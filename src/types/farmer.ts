import type {
  Address,
  AvailabilityWindow,
  BrandedId,
  Certification,
  ClientId,
  DocumentFile,
  FarmerId,
  ListingId,
  Money,
  ProductCategory,
  TimeMetadata,
  UnitOfMeasure,
} from "./common";

export interface Farm extends TimeMetadata {
  id: BrandedId<"FarmId">;
  farmerId: FarmerId;
  name: string;
  address: Address;
  sizeHectares?: number;
  certifications?: Certification[];
  photos?: string[]; // URLs
  description?: string;
}

export type ListingStatus = "DRAFT" | "PUBLISHED" | "PAUSED" | "SOLD_OUT" | "ARCHIVED";

export interface Listing extends TimeMetadata {
  id: ListingId;
  farmerId: FarmerId;
  farmId?: BrandedId<"FarmId">;
  title: string;
  category: ProductCategory;
  variety?: string;
  description?: string;
  unit: UnitOfMeasure;
  pricePerUnit: Money;
  availableQuantity: number; // in unit
  minOrderQuantity?: number;
  harvestDate?: string; // ISO 8601
  photos?: string[]; // URLs
  status: ListingStatus;
}

export interface FarmerProfile extends TimeMetadata {
  id: FarmerId;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  phone?: string;
  email?: string;
  address?: Address;
  certifications?: Certification[];
  documents?: DocumentFile[]; // IDs, permits, etc.
  farms?: Farm[];
  availability?: AvailabilityWindow[];
  preferredLanguages?: ("fr" | "en")[];
  ratingAverage?: number;
  ratingCount?: number;
  followers?: ClientId[];
}


