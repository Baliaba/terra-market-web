import type {
  Address,
  BrandedId,
  DocumentFile,
  DriverId,
  OrganizationInfo,
  TimeMetadata,
  TransporterId,
  VehicleId,
} from "./common";

export type TransporterKind = "INDIVIDUAL" | "COMPANY";

export type VehicleType =
  | "bike"
  | "motorbike"
  | "car"
  | "van"
  | "pickup"
  | "truck_small"
  | "truck_large"
  | "refrigerated_truck";

export interface Vehicle extends TimeMetadata {
  id: VehicleId;
  transporterId: TransporterId;
  type: VehicleType;
  brand?: string;
  model?: string;
  plateNumber: string;
  capacityKg?: number;
  volumeM3?: number;
  refrigerated?: boolean;
  documents?: DocumentFile[];
}

export interface Driver extends TimeMetadata {
  id: DriverId;
  transporterId: TransporterId;
  name: string;
  phone?: string;
  email?: string;
  licenseNumber?: string;
  licenseCategories?: string[]; // e.g., B, C, D
  documents?: DocumentFile[];
}

export interface TransporterProfile extends TimeMetadata {
  id: TransporterId;
  kind: TransporterKind;
  displayName: string;
  logoUrl?: string;
  address?: Address;
  phone?: string;
  email?: string;
  organization?: OrganizationInfo; // for COMPANY
  vehicles?: Vehicle[];
  drivers?: Driver[];
  serviceAreas?: string[]; // cities/regions
  refrigeratedCapability?: boolean;
  maxLoadKg?: number;
  availabilityNotes?: string;
  ratingAverage?: number;
  ratingCount?: number;
}


