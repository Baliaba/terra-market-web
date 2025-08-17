'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Star, 
  Eye, 
  ShoppingCart, 
  Clock,
  CheckCircle,
  Crown,
  Zap,
  Heart,
  Award,
  Leaf
} from 'lucide-react';
import { Product } from '@/types/marketplace';
import { calculatePriceWithCommission, formatPrice, getAvailabilityStatus } from '@/lib/mocks/marketplace';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const priceWithCommission = calculatePriceWithCommission(product);
  const availabilityStatus = getAvailabilityStatus(product);
  
  const getTrustBadgeIcon = (iconName: string) => {
    const icons = {
      CheckCircle,
      Star,
      Zap,
      Crown,
      Heart,
      Award,
      Leaf
    };
    return icons[iconName as keyof typeof icons] || CheckCircle;
  };

  const getFeatureIcon = (iconName: string) => {
    const icons = {
      Leaf,
      MapPin,
      Clock,
      Award,
      Heart
    };
    return icons[iconName as keyof typeof icons] || Leaf;
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-green-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative p-6">
          <div className="flex gap-6">
            {/* Image */}
            <div className="relative w-32 h-32 flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden">
                <Image
                  src={product.images[currentImageIndex] || '/api/placeholder/200/200'}
                  alt={product.name}
                  fill
                  className={`object-cover transition-all duration-500 ${
                    imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                  }`}
                  onLoad={() => setImageLoaded(true)}
                  sizes="128px"
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gray-800 animate-pulse rounded-xl" />
                )}
              </div>
              
              {/* Trust badges overlay */}
              {product.trustBadges.length > 0 && (
                <div className="absolute -top-2 -right-2 flex gap-1">
                  {product.trustBadges.slice(0, 2).map((badge) => {
                    const IconComponent = getTrustBadgeIcon(badge.icon);
                    return (
                      <div
                        key={badge.id}
                        className={`w-6 h-6 ${badge.color} bg-gray-900/80 rounded-full flex items-center justify-center backdrop-blur-sm border border-gray-700/50`}
                        title={badge.description}
                      >
                        <IconComponent className="w-3 h-3" />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold text-white group-hover:text-green-300 transition-colors duration-300 truncate">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-2">
                    par {product.farmer.name}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span>{product.farmer.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      <span>{product.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ShoppingCart className="w-3 h-3" />
                      <span>{product.orders} ventes</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right flex-shrink-0">
                  <div className="text-2xl font-bold text-white mb-1">
                    {formatPrice(priceWithCommission)}
                    <span className="text-sm font-normal text-gray-400">/kg</span>
                  </div>
                  <div className="text-xs text-gray-500 line-through">
                    {formatPrice(product.pricePerKg)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{product.location.city}</span>
                  </div>
                  
                  <div className={`text-sm font-medium ${availabilityStatus.color}`}>
                    {availabilityStatus.label}
                  </div>
                </div>
                
                <Link 
                  href={`/marketplace/product/${product.id}`}
                  className="px-4 py-2 bg-gradient-to-b from-black via-gray-950 to-black hover:from-gray-900 hover:via-gray-800 hover:to-gray-900 text-white rounded-xl transition-all duration-300 text-sm font-medium backdrop-blur-sm border border-gray-700/50 hover:border-gray-600/70 hover:shadow-md hover:shadow-black/30"
                >
                  Voir l&apos;annonce
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-green-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
          <Image
            src={product.images[currentImageIndex] || '/api/placeholder/400/300'}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-500 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-800 animate-pulse" />
          )}
        </div>

        {/* Image indicators */}
        {product.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentImageIndex 
                    ? 'bg-white' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}

        {/* Trust badges */}
        {product.trustBadges.length > 0 && (
          <div className="absolute top-3 right-3 flex flex-col gap-1">
            {product.trustBadges.slice(0, 3).map((badge) => {
              const IconComponent = getTrustBadgeIcon(badge.icon);
              return (
                <div
                  key={badge.id}
                  className={`w-8 h-8 ${badge.color} bg-gray-900/80 rounded-xl flex items-center justify-center backdrop-blur-sm border border-gray-700/50 hover:bg-gray-800/90 transition-colors group/badge`}
                  title={badge.description}
                >
                  <IconComponent className="w-4 h-4" />
                </div>
              );
            })}
          </div>
        )}

        {/* Trending badge */}
        {product.trending && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-orange-500/90 text-orange-100 text-xs font-medium rounded-lg backdrop-blur-sm">
            🔥 Tendance
          </div>
        )}

        {/* Availability status */}
        <div className="absolute bottom-3 right-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-lg bg-gray-900/80 backdrop-blur-sm ${availabilityStatus.color}`}>
            {availabilityStatus.label}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative p-5">
        {/* Header */}
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-white group-hover:text-green-300 transition-colors duration-300 mb-1 line-clamp-1">
            {product.name}
          </h3>
          <p className="text-sm text-gray-400 mb-2">
            par {product.farmer.name}
          </p>
          
          {/* Features */}
          {product.features.filter(f => f.id !== '2' && f.id !== '4').length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {product.features
                .filter(feature => feature.id !== '2' && feature.id !== '4') // Exclure Local et Certification
                .slice(0, 2)
                .map((feature) => {
                  const IconComponent = getFeatureIcon(feature.icon);
                  return (
                    <span 
                      key={feature.id}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-gray-800/50 border border-gray-700/50 ${feature.color}`}
                    >
                      <IconComponent className="w-3 h-3" />
                      {feature.name}
                    </span>
                  );
                })}
            </div>
          )}
        </div>

        {/* Pricing & Location */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">
                {formatPrice(priceWithCommission)}
              </span>
              <span className="text-sm text-gray-400">/kg</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>{product.location.city}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="line-through">{formatPrice(product.pricePerKg)}</span>
            <span className="text-gray-400">+ {product.commission}% commission</span>
          </div>
        </div>

        {/* Stats & Stock */}
        <div className="flex items-center justify-between text-sm mb-4">
          <div className="flex items-center gap-3 text-gray-400">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-current" />
              <span>{product.farmer.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              <span>{product.views}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-xs">
              {product.availableQuantity} {product.unit} dispos
            </span>
            {product.farmer.verified && (
              <div className="flex items-center gap-1 text-blue-400">
                <CheckCircle className="w-3 h-3" />
                <span className="text-xs">Vérifié</span>
              </div>
            )}
          </div>
        </div>

        {/* CTA Button */}
        <Link 
          href={`/marketplace/product/${product.id}`}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-b from-black via-gray-950 to-black hover:from-gray-900 hover:via-gray-800 hover:to-gray-900 text-white font-medium rounded-xl transition-all duration-300 transform hover:scale-[1.02] backdrop-blur-sm border border-gray-700/50 hover:border-gray-600/70 hover:shadow-lg hover:shadow-black/30"
        >
          <span>Voir l&apos;annonce</span>
          <motion.div
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            whileHover={{ x: 2 }}
          >
            →
          </motion.div>
        </Link>
      </div>
    </motion.div>
  );
}
