import type {
  AccountType,
  Address,
  ClientId,
  OrganizationInfo,
  PersonName,
  TimeMetadata,
} from "./common";

export interface ClientProfile extends TimeMetadata {
  id: ClientId;
  type: AccountType; // INDIVIDUAL | COMPANY | COOPERATIVE
  displayName: string;
  avatarUrl?: string;
  email?: string;
  phone?: string;
  billingAddress?: Address;
  shippingAddress?: Address;
  organization?: OrganizationInfo; // for COMPANY/COOPERATIVE
  contactPerson?: PersonName; // for COMPANY/COOPERATIVE
  preferredLanguages?: ("fr" | "en")[];
}


