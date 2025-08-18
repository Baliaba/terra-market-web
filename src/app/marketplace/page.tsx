'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid3X3, List } from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { ProductCard } from '@/components/marketplace/ProductCard';
import { SearchBar } from '@/components/marketplace/SearchBar';
import { FiltersBar } from '@/components/marketplace/FiltersBar';
import { SortingDropdown } from '@/components/marketplace/SortingDropdown';
import { EmptyState } from '@/components/marketplace/EmptyState';
import { MOCK_PRODUCTS } from '@/lib/mocks/marketplace';
import { ProductFilters, SortOption, SORT_OPTIONS } from '@/types/marketplace';

export default function MarketplacePage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState<ProductFilters>({
    search: '',
    categories: [],
    priceRange: { min: 0, max: 10000 },
    location: '',
    availability: 'all',
    features: [],
    organic: false,
    verified: false,
  });
  const [sortOption, setSortOption] = useState<SortOption>(SORT_OPTIONS[0]);
  const [showFilters, setShowFilters] = useState(false);

  // Fonction de filtrage
  const filteredProducts = useMemo(() => {
    const filtered = MOCK_PRODUCTS.filter((product) => {
      // Recherche textuelle
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(searchTerm);
        const matchesDescription = product.description?.toLowerCase().includes(searchTerm);
        const matchesLocation = product.location.city.toLowerCase().includes(searchTerm) ||
                               product.location.region.toLowerCase().includes(searchTerm);
        const matchesFarmer = product.farmer.name.toLowerCase().includes(searchTerm);
        
        if (!matchesName && !matchesDescription && !matchesLocation && !matchesFarmer) {
          return false;
        }
      }

      // Filtres par catégorie
      if (filters.categories.length > 0 && !filters.categories.includes(product.category.id)) {
        return false;
      }

      // Filtre par prix
      if (product.pricePerKg < filters.priceRange.min || product.pricePerKg > filters.priceRange.max) {
        return false;
      }

      // Filtre par localisation
      if (filters.location) {
        const locationTerm = filters.location.toLowerCase();
        const matchesCity = product.location.city.toLowerCase().includes(locationTerm);
        const matchesRegion = product.location.region.toLowerCase().includes(locationTerm);
        if (!matchesCity && !matchesRegion) {
          return false;
        }
      }

      // Filtre par disponibilité
      if (filters.availability !== 'all') {
        const now = new Date();
        const fromDate = new Date(product.availability.from);
        const isCurrentlyAvailable = product.availability.isAvailable && now >= fromDate;
        
        if (filters.availability === 'available' && !isCurrentlyAvailable) {
          return false;
        }
        if (filters.availability === 'coming_soon' && isCurrentlyAvailable) {
          return false;
        }
      }

      // Filtre bio
      if (filters.organic && !product.organic) {
        return false;
      }

      // Filtre producteur vérifié
      if (filters.verified && !product.farmer.verified) {
        return false;
      }

      // Filtres par caractéristiques
      if (filters.features.length > 0) {
        const productFeatureIds = product.features.map(f => f.id);
        const hasRequiredFeatures = filters.features.some(featureId => 
          productFeatureIds.includes(featureId)
        );
        if (!hasRequiredFeatures) {
          return false;
        }
      }

      return true;
    });

    // Tri
    filtered.sort((a, b) => {
      const { field, order } = sortOption;
      
      let aValue: string | number, bValue: string | number;
      
      if (field === 'priceWithCommission') {
        aValue = a.pricePerKg * (1 + a.commission / 100);
        bValue = b.pricePerKg * (1 + b.commission / 100);
      } else {
        aValue = a[field] as string | number;
        bValue = b[field] as string | number;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (order === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [filters, sortOption]);

  const handleFiltersChange = (newFilters: Partial<ProductFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      categories: [],
      priceRange: { min: 0, max: 10000 },
      location: '',
      availability: 'all',
      features: [],
      organic: false,
      verified: false,
    });
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative overflow-hidden pt-20 pb-8"
      >
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
            style={{ backgroundImage: "url('/hero-farmer.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 pt-8">
          <div className="text-center max-w-4xl mx-auto mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
            >
              Place de{" "}
              <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                Marché
              </span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-300 mb-8 leading-relaxed"
            >
              Découvrez les meilleurs produits frais directement des producteurs locaux
            </motion.p>
          </div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <SearchBar 
              value={filters.search}
              onChange={(search) => handleFiltersChange({ search })}
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Filters Bar */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 hover:border-white/30 text-white transition-all duration-300"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">Filtres</span>
                {(filters.categories.length > 0 || filters.features.length > 0 || filters.organic || filters.verified) && (
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                )}
              </button>

              <div className="text-sm text-gray-400">
                {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <SortingDropdown 
                value={sortOption}
                onChange={setSortOption}
              />
              
              <div className="hidden md:flex items-center gap-2 p-1 bg-white/10 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition-all duration-200 ${
                    viewMode === 'grid' 
                      ? 'bg-white/20 text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-all duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-white/20 text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <FiltersBar 
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClear={clearFilters}
              />
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className={`grid gap-6 ${
              viewMode === 'grid'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 '
                : 'grid-cols-1'
            }`}
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <ProductCard 
                  product={product} 
                  viewMode={viewMode}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <EmptyState 
            onClearFilters={clearFilters}
            hasActiveFilters={
              filters.search !== '' ||
              filters.categories.length > 0 ||
              filters.features.length > 0 ||
              filters.organic ||
              filters.verified
            }
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
