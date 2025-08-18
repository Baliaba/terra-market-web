'use client';

import { useState, useRef, useEffect } from 'react';
import { 
  MapPin, 
  DollarSign, 
  CheckCircle, 
  X,
  ChevronDown 
} from 'lucide-react';

import { ProductFilters, PRODUCT_CATEGORIES } from '@/types/marketplace';
import { formatPrice, MOCK_PRODUCTS } from '@/lib/mocks/marketplace';
import { DropdownPortal } from './DropdownPortal';

interface FiltersBarProps {
  filters: ProductFilters;
  onFiltersChange: (filters: Partial<ProductFilters>) => void;
  onClear: () => void;
}

export function FiltersBar({ filters, onFiltersChange, onClear }: FiltersBarProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const categoriesRef = useRef<HTMLButtonElement>(null);
  const priceRef = useRef<HTMLButtonElement>(null);
  const locationRef = useRef<HTMLButtonElement>(null);
  const availabilityRef = useRef<HTMLButtonElement>(null);

  // Extraire les villes uniques des produits avec comptage
  const availableCities = Array.from(
    new Set(MOCK_PRODUCTS.map(product => product.location.city))
  ).sort();

  const getCityProductCount = (city: string) => {
    return MOCK_PRODUCTS.filter(product => product.location.city === city).length;
  };

  // Fermer le dropdown lors du scroll ou redimensionnement
  useEffect(() => {
    const handleScrollOrResize = () => {
      if (activeDropdown) {
        setActiveDropdown(null);
      }
    };

    window.addEventListener('scroll', handleScrollOrResize);
    window.addEventListener('resize', handleScrollOrResize);

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [activeDropdown]);

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter(id => id !== categoryId)
      : [...filters.categories, categoryId];
    onFiltersChange({ categories: newCategories });
  };

  // const handleFeatureToggle = (featureId: string) => {
  //   const newFeatures = filters.features.includes(featureId)
  //     ? filters.features.filter(id => id !== featureId)
  //     : [...filters.features, featureId];
  //   onFiltersChange({ features: newFeatures });
  // };

  const handlePriceRangeChange = (min: number, max: number) => {
    onFiltersChange({ priceRange: { min, max } });
  };

  const hasActiveFilters = 
    filters.categories.length > 0 ||
    filters.features.length > 0 ||
    filters.organic ||
    filters.verified ||
    filters.location !== '' ||
    filters.availability !== 'all';

  return (
    <div className="pt-6 border-t border-gray-700/50 mt-4">
      <div className="flex flex-wrap gap-4 mb-4">
        
        {/* Categories Filter */}
        <div className="relative">
          <button
            ref={categoriesRef}
            onClick={() => toggleDropdown('categories')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300
              ${filters.categories.length > 0
                ? 'bg-green-500/20 border-green-400/30 text-green-300'
                : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
              }
            `}
          >
            <span>Catégories</span>
            {filters.categories.length > 0 && (
              <span className="bg-green-400/30 text-green-300 px-2 py-0.5 rounded-full text-xs">
                {filters.categories.length}
              </span>
            )}
            <ChevronDown className={`w-4 h-4 transition-transform ${
              activeDropdown === 'categories' ? 'rotate-180' : ''
            }`} />
          </button>

          <DropdownPortal
            isOpen={activeDropdown === 'categories'} 
            buttonRef={categoriesRef as React.RefObject<HTMLButtonElement>}
            className="min-w-[250px]"
            onClose={() => setActiveDropdown(null)}
          >
            <div className="bg-gray-900/95 backdrop-blur-xl rounded-xl border border-gray-700 p-4">
              <div className="space-y-2">
                {PRODUCT_CATEGORIES.map((category) => (
                  <label
                    key={category.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={filters.categories.includes(category.id)}
                      onChange={() => handleCategoryToggle(category.id)}
                      className="sr-only"
                    />
                    <div className={`
                      w-4 h-4 rounded border-2 flex items-center justify-center transition-all
                      ${filters.categories.includes(category.id)
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-400 hover:border-gray-300'
                      }
                    `}>
                      {filters.categories.includes(category.id) && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className="text-gray-300">{category.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </DropdownPortal>
        </div>

        {/* Price Range Filter */}
        <div className="relative">
          <button
            ref={priceRef}
            onClick={() => toggleDropdown('price')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300
              ${filters.priceRange.min > 0 || filters.priceRange.max < 10000
                ? 'bg-blue-500/20 border-blue-400/30 text-blue-300'
                : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
              }
            `}
          >
            <DollarSign className="w-4 h-4" />
            <span>Prix</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${
              activeDropdown === 'price' ? 'rotate-180' : ''
            }`} />
          </button>

          <DropdownPortal
            isOpen={activeDropdown === 'price'} 
            buttonRef={priceRef as React.RefObject<HTMLButtonElement>}
            className="min-w-[300px]"
            onClose={() => setActiveDropdown(null)}
          >
            <div className="bg-gray-900/95 backdrop-blur-xl rounded-xl border border-gray-700 p-4">
              <div className="space-y-4">
                <div className="text-sm text-gray-400 mb-3">
                  Prix par kg: {formatPrice(filters.priceRange.min)} - {formatPrice(filters.priceRange.max)}
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Prix minimum</label>
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      step="100"
                      value={filters.priceRange.min}
                      onChange={(e) => handlePriceRangeChange(parseInt(e.target.value), filters.priceRange.max)}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Prix maximum</label>
                    <input
                      type="range"
                      min="1000"
                      max="10000"
                      step="100"
                      value={filters.priceRange.max}
                      onChange={(e) => handlePriceRangeChange(filters.priceRange.min, parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </DropdownPortal>
        </div>

        {/* Location Filter */}
        <div className="relative">
          <button
            ref={locationRef}
            onClick={() => toggleDropdown('location')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300 min-w-[180px]
              ${filters.location
                ? 'bg-orange-500/20 border-orange-400/30 text-orange-300'
                : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
              }
            `}
          >
            <MapPin className="w-4 h-4" />
            <span className="flex-1 text-left">
              {filters.location || 'Toutes les villes'}
            </span>
            {filters.location && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFiltersChange({ location: '' });
                }}
                className="text-gray-400 hover:text-white transition-colors ml-1"
              >
                <X className="w-3 h-3" />
              </button>
            )}
            <ChevronDown className={`w-4 h-4 transition-transform ${
              activeDropdown === 'location' ? 'rotate-180' : ''
            }`} />
          </button>

          <DropdownPortal
            isOpen={activeDropdown === 'location'} 
            buttonRef={locationRef as React.RefObject<HTMLButtonElement>}
            className="min-w-[220px]"
            onClose={() => setActiveDropdown(null)}
          >
            <div className="bg-gray-900/95 backdrop-blur-xl rounded-xl border border-gray-700 p-4 max-h-[300px] overflow-y-auto">
              <div className="space-y-2">
                <button
                  onClick={() => {
                    onFiltersChange({ location: '' });
                    setActiveDropdown(null);
                  }}
                  className={`
                    w-full flex items-center gap-3 p-2 rounded-lg text-left text-sm
                    transition-all duration-200
                    ${!filters.location
                      ? 'bg-orange-500/20 text-orange-300'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }
                  `}
                >
                  <MapPin className="w-4 h-4" />
                  <span>Toutes les villes</span>
                </button>
                
                <div className="border-t border-gray-700/50 my-2"></div>
                
                {availableCities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      onFiltersChange({ location: city });
                      setActiveDropdown(null);
                    }}
                    className={`
                      w-full flex items-center justify-between gap-3 p-2 rounded-lg text-left text-sm
                      transition-all duration-200
                      ${filters.location === city
                        ? 'bg-orange-500/20 text-orange-300'
                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4" />
                      <span>{city}</span>
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-800/50 px-2 py-0.5 rounded-full">
                      {getCityProductCount(city)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </DropdownPortal>
        </div>

        {/* Availability Filter */}
        <div className="relative">
          <button
            ref={availabilityRef}
            onClick={() => toggleDropdown('availability')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300
              ${filters.availability !== 'all'
                ? 'bg-orange-500/20 border-orange-400/30 text-orange-300'
                : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
              }
            `}
          >
            <span>Disponibilité</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${
              activeDropdown === 'availability' ? 'rotate-180' : ''
            }`} />
          </button>

          <DropdownPortal
            isOpen={activeDropdown === 'availability'}
            buttonRef={availabilityRef as React.RefObject<HTMLButtonElement>}
            className="min-w-[200px]"
            onClose={() => setActiveDropdown(null)}
          >
            <div className="bg-gray-900/95 backdrop-blur-xl rounded-xl border border-gray-700 p-4">
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'Tous' },
                  { value: 'available', label: 'Disponible maintenant' },
                  { value: 'coming_soon', label: 'Bientôt disponible' }
                ].map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer transition-colors"
                  >
                    <input
                      type="radio"
                      name="availability"
                      value={option.value}
                      checked={filters.availability === option.value}
                      onChange={(e) => onFiltersChange({ availability: e.target.value as 'all' | 'available' | 'coming_soon' })}
                      className="sr-only"
                    />
                    <div className={`
                      w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all
                      ${filters.availability === option.value
                        ? 'bg-orange-500 border-orange-500'
                        : 'border-gray-400 hover:border-gray-300'
                      }
                    `}>
                      {filters.availability === option.value && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-gray-300">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </DropdownPortal>
        </div>

        {/* Quick Filters */}
        <button
          onClick={() => onFiltersChange({ organic: !filters.organic })}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300
            ${filters.organic
              ? 'bg-green-500/20 border-green-400/30 text-green-300'
              : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
            }
          `}
        >
          <span>Bio</span>
        </button>

        <button
          onClick={() => onFiltersChange({ verified: !filters.verified })}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300
            ${filters.verified
              ? 'bg-purple-500/20 border-purple-400/30 text-purple-300'
              : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
            }
          `}
        >
          <CheckCircle className="w-4 h-4" />
          <span>Vérifié</span>
        </button>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <div className="flex justify-end">
          <button
            onClick={onClear}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            Effacer tous les filtres
          </button>
        </div>
      )}


    </div>
  );
}
