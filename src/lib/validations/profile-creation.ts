import { z } from 'zod';

// Schema pour le choix du type de profil (étape 1)
export const profileTypeSchema = z.object({
  userType: z.enum(['FARMER', 'TRANSPORTER', 'CLIENT'] as const),
  accountType: z.enum(['INDIVIDUAL', 'COMPANY', 'COOPERATIVE'] as const),
});

// Schema pour les informations personnelles (étape 2)
export const personalInfoSchema = z
  .object({
    firstName: z
      .string()
      .min(2, "Le prénom doit contenir au moins 2 caractères"),
    lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    email: z.string().email({ message: "Format d'email invalide" }),
    password: z
      .string()
      .min(6, "Le mot de passe doit contenir au moins 6 caractères")
      .regex(/[A-Z]/, "Le mot de passe doit contenir au moins une majuscule")
      .regex(/[a-z]/, "Le mot de passe doit contenir au moins une minuscule")
      .regex(/\d/, "Le mot de passe doit contenir au moins un chiffre"),
    confirmPassword: z.string(),
    phone: z.string().min(8, "Numéro de téléphone invalide"),
    displayName: z
      .string()
      .min(2, "Le nom d'affichage doit contenir au moins 2 caractères"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

// Schema pour les informations de base communes (combinaison des deux)
export const baseInfoSchema = z
  .object({
    // From profileTypeSchema
    userType: z.enum(["FARMER", "TRANSPORTER", "CLIENT"] as const),
    accountType: z.enum(["INDIVIDUAL", "COMPANY", "COOPERATIVE"] as const),
    // From personalInfoSchema
    firstName: z
      .string()
      .min(2, "Le prénom doit contenir au moins 2 caractères"),
    lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    email: z.string().email({ message: "Format d'email invalide" }),
    password: z
      .string()
      .min(6, "Le mot de passe doit contenir au moins 6 caractères")
      .regex(/[A-Z]/, "Le mot de passe doit contenir au moins une majuscule")
      .regex(/[a-z]/, "Le mot de passe doit contenir au moins une minuscule")
      .regex(/\d/, "Le mot de passe doit contenir au moins un chiffre"),
    confirmPassword: z.string(),
    phone: z.string().min(8, "Numéro de téléphone invalide"),
    displayName: z
      .string()
      .min(2, "Le nom d'affichage doit contenir au moins 2 caractères"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

// Schema pour l'adresse
export const addressSchema = z.object({
  line1: z.string().min(5, 'Adresse incomplète'),
  line2: z.string().optional(),
  city: z.string().min(2, 'Ville requise'),
  region: z.string().optional(),
  postalCode: z.string().optional(),
  countryCode: z.string().length(2, 'Code pays invalide').default('CM'),
});

// Schema pour les informations d'organisation (entreprise/coopérative)
export const organizationSchema = z.object({
  legalName: z.string().min(2, 'Nom légal requis'),
  registrationNumber: z.string().optional(),
  taxId: z.string().optional(),
  contactPersonFirstName: z.string().optional(),
  contactPersonLastName: z.string().optional(),
});

// Schema pour les détails spécifiques aux agriculteurs
export const farmerDetailsSchema = z.object({
  bio: z.string().max(500, 'Description trop longue (max 500 caractères)').optional(),
  farmName: z.string().min(2, 'Nom de l\'exploitation requis'),
  farmSizeHectares: z.number().min(0.1, 'Taille de l\'exploitation invalide').optional(),
  mainProducts: z.array(z.string()).min(1, 'Sélectionnez au moins un produit'),
  certifications: z.array(z.string()).optional(),
  preferredLanguages: z.array(z.enum(['fr', 'en'])).default(['fr']),
});

// Schema pour les détails spécifiques aux transporteurs
export const transporterDetailsSchema = z.object({
  serviceAreas: z.array(z.string()).min(1, 'Sélectionnez au moins une zone de service'),
  vehicleTypes: z.array(z.string()).min(1, 'Sélectionnez au moins un type de véhicule'),
  maxLoadKg: z.number().min(1, 'Capacité de charge requise').optional(),
  refrigeratedCapability: z.boolean().default(false),
  availabilityNotes: z.string().max(300, 'Notes trop longues (max 300 caractères)').optional(),
});

// Schema pour les détails spécifiques aux clients
export const clientDetailsSchema = z.object({
  businessType: z.string().min(2, 'Type d\'activité requis'),
  volumeNeeds: z.enum(['SMALL', 'MEDIUM', 'LARGE'] as const),
  preferredProducts: z.array(z.string()).optional(),
  deliveryFrequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'OCCASIONAL'] as const),
  preferredLanguages: z.array(z.enum(['fr', 'en'])).default(['fr']),
});

// Schema de récapitulatif final
export const summarySchema = z.object({
  termsAccepted: z.boolean().refine(val => val === true, {
    message: 'Vous devez accepter les conditions d\'utilisation'
  }),
  privacyAccepted: z.boolean().refine(val => val === true, {
    message: 'Vous devez accepter la politique de confidentialité'
  }),
  marketingConsent: z.boolean().default(false),
});

// Types TypeScript dérivés des schémas
export type ProfileType = z.infer<typeof profileTypeSchema>;
export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type BaseInfo = z.infer<typeof baseInfoSchema>;
export type Address = z.infer<typeof addressSchema>;
export type Organization = z.infer<typeof organizationSchema>;
export type FarmerDetails = z.infer<typeof farmerDetailsSchema>;
export type TransporterDetails = z.infer<typeof transporterDetailsSchema>;
export type ClientDetails = z.infer<typeof clientDetailsSchema>;
export type Summary = z.infer<typeof summarySchema>;

export interface ProfileCreationData {
  profileType: ProfileType;
  personalInfo: PersonalInfo;
  address: Address;
  organization?: Organization;
  farmerDetails?: FarmerDetails;
  transporterDetails?: TransporterDetails;
  clientDetails?: ClientDetails;
  summary: Summary;
}

// Constantes pour les options
export const PRODUCT_CATEGORIES = [
  { value: 'fruits', label: 'Fruits' },
  { value: 'vegetables', label: 'Légumes' },
  { value: 'grains', label: 'Céréales' },
  { value: 'legumes', label: 'Légumineuses' },
  { value: 'herbs', label: 'Herbes et épices' },
  { value: 'other', label: 'Autres' },
] as const;

export const VEHICLE_TYPES = [
  { value: 'motorbike', label: 'Moto' },
  { value: 'car', label: 'Voiture' },
  { value: 'van', label: 'Camionnette' },
  { value: 'pickup', label: 'Pick-up' },
  { value: 'truck_small', label: 'Petit camion' },
  { value: 'truck_large', label: 'Gros camion' },
  { value: 'refrigerated_truck', label: 'Camion frigorifique' },
] as const;

export const CERTIFICATION_TYPES = [
  { value: 'BIO', label: 'Agriculture biologique' },
  { value: 'GLOBALGAP', label: 'GlobalGAP' },
  { value: 'FAIRTRADE', label: 'Commerce équitable' },
  { value: 'OTHER', label: 'Autre certification' },
] as const;

export const CAMEROON_REGIONS = [
  { value: 'adamaoua', label: 'Adamaoua' },
  { value: 'centre', label: 'Centre' },
  { value: 'est', label: 'Est' },
  { value: 'extreme-nord', label: 'Extrême-Nord' },
  { value: 'littoral', label: 'Littoral' },
  { value: 'nord', label: 'Nord' },
  { value: 'nord-ouest', label: 'Nord-Ouest' },
  { value: 'ouest', label: 'Ouest' },
  { value: 'sud', label: 'Sud' },
  { value: 'sud-ouest', label: 'Sud-Ouest' },
] as const;
