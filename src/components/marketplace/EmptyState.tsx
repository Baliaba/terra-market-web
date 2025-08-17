'use client';

import { motion } from 'framer-motion';
import { Search, RefreshCw, Sprout } from 'lucide-react';

interface EmptyStateProps {
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export function EmptyState({ onClearFilters, hasActiveFilters }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-6"
    >
      {/* Illustration */}
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
        className="relative mb-8"
      >
        <div className="w-32 h-32 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-green-400/20">
          <div className="w-24 h-24 bg-gradient-to-br from-green-500/30 to-emerald-500/30 rounded-full flex items-center justify-center">
            {hasActiveFilters ? (
              <Search className="w-12 h-12 text-green-300" strokeWidth={1.5} />
            ) : (
              <Sprout className="w-12 h-12 text-green-300" strokeWidth={1.5} />
            )}
          </div>
        </div>
        
        {/* Floating elements */}
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400/30 rounded-full border border-yellow-400/50"
        />
        <motion.div
          animate={{ 
            y: [0, -8, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute -bottom-1 -left-3 w-4 h-4 bg-blue-400/30 rounded-full border border-blue-400/50"
        />
      </motion.div>

      {/* Content */}
      <div className="text-center max-w-md">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-semibold text-white mb-3"
        >
          {hasActiveFilters ? 'Aucun produit trouvé' : 'Place de marché vide'}
        </motion.h3>
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 mb-6 leading-relaxed"
        >
          {hasActiveFilters 
            ? 'Aucun produit ne correspond à vos critères de recherche. Essayez de modifier vos filtres ou d\'élargir votre recherche.'
            : 'Il n\'y a actuellement aucun produit disponible sur la place de marché. Revenez bientôt pour découvrir les dernières offres de nos producteurs.'
          }
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              <RefreshCw className="w-4 h-4" />
              Effacer les filtres
            </button>
          )}
          
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-gray-300 hover:text-white font-medium rounded-xl transition-all duration-300"
          >
            <RefreshCw className="w-4 h-4" />
            Actualiser
          </button>
        </motion.div>
      </div>

      {/* Suggestions */}
      {hasActiveFilters && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 p-6 bg-white/[0.02] rounded-2xl border border-white/10 max-w-lg"
        >
          <h4 className="text-lg font-medium text-white mb-3">Suggestions :</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">•</span>
              Vérifiez l&apos;orthographe de vos mots-clés
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">•</span>
              Utilisez des termes plus généraux
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">•</span>
              Essayez différentes catégories de produits
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">•</span>
              Élargissez votre zone géographique
            </li>
          </ul>
        </motion.div>
      )}
    </motion.div>
  );
}
