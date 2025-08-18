import { Product, PRODUCT_CATEGORIES, PRODUCT_FEATURES, TRUST_BADGES } from '@/types/marketplace';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Tomates fraîches",
    category: PRODUCT_CATEGORIES[0], // Légumes
    description:
      "Tomates rouges fraîches, cultivées sans pesticides dans notre exploitation familiale.",
    pricePerKg: 1500, // 1500 FCFA/kg
    availableQuantity: 250,
    unit: "kg",
    location: {
      city: "Douala",
      region: "Littoral",
      coordinates: { lat: 4.0511, lng: 9.7679 },
    },
    farmer: {
      id: "farmer1",
      name: "Jean Ngamba",
      rating: 4.8,
      totalSales: 156,
      verified: true,
    },
    images: [
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1546470427-e2853d3b7d3b?w=400&h=300&fit=crop&auto=format",
    ],
    availability: {
      from: "2024-01-15T00:00:00Z",
      to: "2024-02-15T00:00:00Z",
      isAvailable: true,
    },
    features: [PRODUCT_FEATURES[0], PRODUCT_FEATURES[1], PRODUCT_FEATURES[2]], // Bio, Local, Frais
    commission: 3.5,
    createdAt: "2024-01-10T10:00:00Z",
    updatedAt: "2024-01-10T10:00:00Z",
    views: 245,
    orders: 23,
    trending: true,
    organic: true,
    trustBadges: [TRUST_BADGES[0], TRUST_BADGES[1]], // Vérifié, Top vendeur
  },
  {
    id: "2",
    name: "Bananes plantain",
    category: PRODUCT_CATEGORIES[1], // Fruits
    description:
      "Bananes plantain mûres, parfaites pour la cuisson traditionnelle.",
    pricePerKg: 800,
    availableQuantity: 500,
    unit: "kg",
    location: {
      city: "Yaoundé",
      region: "Centre",
      coordinates: { lat: 3.848, lng: 11.5021 },
    },
    farmer: {
      id: "farmer2",
      name: "Marie Essomba",
      rating: 4.6,
      totalSales: 89,
      verified: true,
    },
    images: [
      "https://img.freepik.com/free-photo/fresh-raw-bananas-arrangement_23-2150764354.jpg",
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop&auto=format",
    ],
    availability: {
      from: "2024-01-12T00:00:00Z",
      to: "2024-03-12T00:00:00Z",
      isAvailable: true,
    },
    features: [PRODUCT_FEATURES[1], PRODUCT_FEATURES[4]], // Local, Commerce équitable
    commission: 3.0,
    createdAt: "2024-01-08T14:30:00Z",
    updatedAt: "2024-01-08T14:30:00Z",
    views: 189,
    orders: 31,
    trending: false,
    organic: false,
    trustBadges: [TRUST_BADGES[0], TRUST_BADGES[2]], // Vérifié, Livraison rapide
  },
  {
    id: "3",
    name: "Riz paddy",
    category: PRODUCT_CATEGORIES[2], // Céréales
    description:
      "Riz paddy de qualité supérieure, récolte 2024. Idéal pour transformation.",
    pricePerKg: 2200,
    availableQuantity: 1000,
    unit: "tonne",
    location: {
      city: "Maroua",
      region: "Extrême-Nord",
      coordinates: { lat: 10.591, lng: 14.3156 },
    },
    farmer: {
      id: "farmer3",
      name: "Ahmadou Bello",
      rating: 4.9,
      totalSales: 234,
      verified: true,
    },
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=400&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop&auto=format",
    ],
    availability: {
      from: "2024-01-20T00:00:00Z",
      to: "2024-06-20T00:00:00Z",
      isAvailable: true,
    },
    features: [PRODUCT_FEATURES[3], PRODUCT_FEATURES[4]], // Certification, Commerce équitable
    commission: 4.0,
    createdAt: "2024-01-05T09:15:00Z",
    updatedAt: "2024-01-05T09:15:00Z",
    views: 456,
    orders: 12,
    trending: true,
    organic: false,
    trustBadges: [TRUST_BADGES[0], TRUST_BADGES[1], TRUST_BADGES[3]], // Vérifié, Top vendeur, Qualité premium
  },
  {
    id: "4",
    name: "Patates douces",
    category: PRODUCT_CATEGORIES[3], // Tubercules
    description:
      "Patates douces orange, riches en vitamines. Production biologique certifiée.",
    pricePerKg: 1200,
    availableQuantity: 180,
    unit: "kg",
    location: {
      city: "Bamenda",
      region: "Nord-Ouest",
      coordinates: { lat: 5.9631, lng: 10.1591 },
    },
    farmer: {
      id: "farmer4",
      name: "Grace Tanyi",
      rating: 4.7,
      totalSales: 67,
      verified: false,
    },
    images: [
      "https://img.freepik.com/free-photo/front-view-stacked-potatoes_23-2148599918.jpg?t=st=1755463465~exp=1755467065~hmac=eba85356bec68a8ced4548a9b12c5a88e2cd6a1a25e0a41c8c6367022c7a56cb&w=2000",
    ],
    availability: {
      from: "2024-01-18T00:00:00Z",
      to: "2024-04-18T00:00:00Z",
      isAvailable: true,
    },
    features: [PRODUCT_FEATURES[0], PRODUCT_FEATURES[1]], // Bio, Local
    commission: 3.5,
    createdAt: "2024-01-12T16:45:00Z",
    updatedAt: "2024-01-12T16:45:00Z",
    views: 134,
    orders: 18,
    trending: false,
    organic: true,
    trustBadges: [TRUST_BADGES[2]], // Livraison rapide
  },
  {
    id: "5",
    name: "Haricots rouges",
    category: PRODUCT_CATEGORIES[4], // Légumineuses
    description:
      "Haricots rouges secs, séchés au soleil. Parfaits pour les plats traditionnels.",
    pricePerKg: 1800,
    availableQuantity: 300,
    unit: "sac",
    location: {
      city: "Bafoussam",
      region: "Ouest",
      coordinates: { lat: 5.4781, lng: 10.4167 },
    },
    farmer: {
      id: "farmer5",
      name: "Paul Kemajou",
      rating: 4.5,
      totalSales: 45,
      verified: true,
    },
    images: [
      "https://img.freepik.com/free-photo/red-bean-paste-brown-wood-floor_1150-17185.jpg",
      "https://images.unsplash.com/photo-1583388206744-6bdb07ce2969?w=400&h=300&fit=crop&auto=format",
    ],
    availability: {
      from: "2024-01-25T00:00:00Z",
      to: "2024-12-25T00:00:00Z",
      isAvailable: false,
    },
    features: [PRODUCT_FEATURES[1], PRODUCT_FEATURES[3]], // Local, Certification
    commission: 3.0,
    createdAt: "2024-01-15T11:20:00Z",
    updatedAt: "2024-01-15T11:20:00Z",
    views: 89,
    orders: 7,
    trending: false,
    organic: false,
    trustBadges: [TRUST_BADGES[0]], // Vérifié
  },
  {
    id: "6",
    name: "Piment rouge",
    category: PRODUCT_CATEGORIES[5], // Épices
    description:
      "Piment rouge fort, cultivé biologiquement. Parfait pour relever vos plats.",
    pricePerKg: 3500,
    availableQuantity: 50,
    unit: "kg",
    location: {
      city: "Garoua",
      region: "Nord",
      coordinates: { lat: 9.3265, lng: 13.3952 },
    },
    farmer: {
      id: "farmer6",
      name: "Fatimata Souley",
      rating: 4.8,
      totalSales: 123,
      verified: true,
    },
    images: [
      "https://img.freepik.com/free-photo/african-people-harvesting-vegetables_23-2151441244.jpg?t=st=1755463705~exp=1755467305~hmac=41d2eda6a471090ecb73c7198ae1022038c2befa965452d0193c4235c90b2129&w=2000",
    ],
    availability: {
      from: "2024-01-14T00:00:00Z",
      to: "2024-03-14T00:00:00Z",
      isAvailable: true,
    },
    features: [PRODUCT_FEATURES[0], PRODUCT_FEATURES[2], PRODUCT_FEATURES[3]], // Bio, Frais, Certification
    commission: 4.5,
    createdAt: "2024-01-09T13:10:00Z",
    updatedAt: "2024-01-09T13:10:00Z",
    views: 267,
    orders: 28,
    trending: true,
    organic: true,
    trustBadges: [TRUST_BADGES[0], TRUST_BADGES[1], TRUST_BADGES[3]], // Vérifié, Top vendeur, Qualité premium
  },
  {
    id: "7",
    name: "Concombres",
    category: PRODUCT_CATEGORIES[0], // Légumes
    description: "Concombres frais et croquants, parfaits pour les salades.",
    pricePerKg: 1000,
    availableQuantity: 120,
    unit: "kg",
    location: {
      city: "Kribi",
      region: "Sud",
      coordinates: { lat: 2.9393, lng: 9.9073 },
    },
    farmer: {
      id: "farmer7",
      name: "Simon Mba",
      rating: 4.4,
      totalSales: 34,
      verified: false,
    },
    images: [
      "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&h=300&fit=crop&auto=format",
    ],
    availability: {
      from: "2024-01-16T00:00:00Z",
      to: "2024-02-16T00:00:00Z",
      isAvailable: true,
    },
    features: [PRODUCT_FEATURES[1], PRODUCT_FEATURES[2]], // Local, Frais
    commission: 3.0,
    createdAt: "2024-01-11T08:30:00Z",
    updatedAt: "2024-01-11T08:30:00Z",
    views: 98,
    orders: 15,
    trending: false,
    organic: false,
    trustBadges: [],
  },
  {
    id: "8",
    name: "Mangues Kent",
    category: PRODUCT_CATEGORIES[1], // Fruits
    description:
      "Mangues Kent juteuses et sucrées, cueillies à maturité parfaite.",
    pricePerKg: 2000,
    availableQuantity: 200,
    unit: "kg",
    location: {
      city: "Ngaoundéré",
      region: "Adamaoua",
      coordinates: { lat: 7.3167, lng: 13.5833 },
    },
    farmer: {
      id: "farmer8",
      name: "Ibrahim Mohamadou",
      rating: 4.9,
      totalSales: 178,
      verified: true,
    },
    images: [
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1605024451018-5ec7c5ae9d51?w=400&h=300&fit=crop&auto=format",
    ],
    availability: {
      from: "2024-03-01T00:00:00Z",
      to: "2024-05-31T00:00:00Z",
      isAvailable: false,
    },
    features: [PRODUCT_FEATURES[1], PRODUCT_FEATURES[4]], // Local, Commerce équitable
    commission: 3.5,
    createdAt: "2024-01-07T15:45:00Z",
    updatedAt: "2024-01-07T15:45:00Z",
    views: 312,
    orders: 45,
    trending: true,
    organic: false,
    trustBadges: [TRUST_BADGES[0], TRUST_BADGES[1], TRUST_BADGES[2]], // Vérifié, Top vendeur, Livraison rapide
  },
];

// Utilitaires pour le marketplace
export const calculatePriceWithCommission = (product: Product): number => {
  return Math.round(product.pricePerKg * (1 + product.commission / 100));
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XAF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price).replace('XAF', 'FCFA');
};

export const getAvailabilityStatus = (product: Product): {
  status: 'available' | 'coming_soon' | 'out_of_stock';
  label: string;
  color: string;
} => {
  const now = new Date();
  const fromDate = new Date(product.availability.from);
  const toDate = new Date(product.availability.to);

  if (!product.availability.isAvailable || product.availableQuantity === 0) {
    return {
      status: 'out_of_stock',
      label: 'Épuisé',
      color: 'text-red-600'
    };
  }

  if (now < fromDate) {
    return {
      status: 'coming_soon',
      label: 'Bientôt disponible',
      color: 'text-orange-600'
    };
  }

  if (now >= fromDate && now <= toDate) {
    return {
      status: 'available',
      label: 'Disponible',
      color: 'text-green-600'
    };
  }

  return {
    status: 'out_of_stock',
    label: 'Saison terminée',
    color: 'text-gray-600'
  };
};
