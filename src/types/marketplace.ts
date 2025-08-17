export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description?: string;
  pricePerKg: number; // Prix en FCFA
  availableQuantity: number; // En kg
  unit: 'kg' | 'tonne' | 'sac';
  location: {
    city: string;
    region: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  farmer: {
    id: string;
    name: string;
    rating: number;
    totalSales: number;
    verified: boolean;
  };
  images: string[];
  availability: {
    from: string; // Date ISO
    to: string; // Date ISO
    isAvailable: boolean;
  };
  features: ProductFeature[];
  commission: number; // Pourcentage de commission
  createdAt: string;
  updatedAt: string;
  views: number;
  orders: number;
  trending: boolean;
  organic: boolean;
  trustBadges: TrustBadge[];
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  icon: string; // Lucide icon name
  color: string;
}

export interface ProductFeature {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface TrustBadge {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface ProductFilters {
  search: string;
  categories: string[];
  priceRange: {
    min: number;
    max: number;
  };
  location: string;
  availability: 'all' | 'available' | 'coming_soon';
  features: string[];
  organic: boolean;
  verified: boolean;
}

export interface SortOption {
  value: string;
  label: string;
  field: keyof Product | 'priceWithCommission';
  order: 'asc' | 'desc';
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: '1', name: 'Légumes', slug: 'legumes', icon: 'Carrot', color: 'text-green-600' },
  { id: '2', name: 'Fruits', slug: 'fruits', icon: 'Apple', color: 'text-red-600' },
  { id: '3', name: 'Céréales', slug: 'cereales', icon: 'Wheat', color: 'text-yellow-600' },
  { id: '4', name: 'Tubercules', slug: 'tubercules', icon: 'Zap', color: 'text-orange-600' },
  { id: '5', name: 'Légumineuses', slug: 'legumineuses', icon: 'Sprout', color: 'text-green-700' },
  { id: '6', name: 'Épices', slug: 'epices', icon: 'Flame', color: 'text-red-700' },
];

export const PRODUCT_FEATURES: ProductFeature[] = [
  { id: '1', name: 'Bio', icon: 'Leaf', color: 'text-green-600' },
  { id: '2', name: 'Local', icon: 'MapPin', color: 'text-blue-600' },
  { id: '3', name: 'Frais du jour', icon: 'Clock', color: 'text-orange-600' },
  { id: '4', name: 'Certification', icon: 'Award', color: 'text-purple-600' },
  { id: '5', name: 'Commerce équitable', icon: 'Heart', color: 'text-pink-600' },
];

export const TRUST_BADGES: TrustBadge[] = [
  { 
    id: '1', 
    name: 'Producteur vérifié', 
    icon: 'CheckCircle', 
    color: 'text-green-600', 
    description: 'Identité et exploitation vérifiées'
  },
  { 
    id: '2', 
    name: 'Top vendeur', 
    icon: 'Star', 
    color: 'text-yellow-600', 
    description: 'Plus de 100 ventes réussies'
  },
  { 
    id: '3', 
    name: 'Livraison rapide', 
    icon: 'Zap', 
    color: 'text-blue-600', 
    description: 'Expédie sous 24h'
  },
  { 
    id: '4', 
    name: 'Qualité premium', 
    icon: 'Crown', 
    color: 'text-purple-600', 
    description: 'Produits de qualité supérieure'
  },
];

export const SORT_OPTIONS: SortOption[] = [
  { value: 'price_asc', label: 'Prix croissant', field: 'pricePerKg', order: 'asc' },
  { value: 'price_desc', label: 'Prix décroissant', field: 'pricePerKg', order: 'desc' },
  { value: 'date_desc', label: 'Plus récent', field: 'createdAt', order: 'desc' },
  { value: 'popularity', label: 'Popularité', field: 'orders', order: 'desc' },
  { value: 'availability', label: 'Disponibilité', field: 'availability', order: 'desc' },
];
