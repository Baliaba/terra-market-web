'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ 
  value, 
  onChange, 
  placeholder = "Rechercher des produits, producteurs, lieux..." 
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="relative max-w-2xl mx-auto">
      <div className={`
        relative overflow-hidden rounded-2xl transition-all duration-300
        ${isFocused 
          ? 'bg-white/20 border-white/30 shadow-2xl' 
          : 'bg-white/10 border-white/20 shadow-xl'
        }
        border backdrop-blur-xl
      `}>
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 opacity-0 transition-opacity duration-300" />
        
        <div className="relative flex items-center">
          <div className="pl-6 pr-3 py-4">
            <Search className={`
              w-5 h-5 transition-colors duration-300
              ${isFocused ? 'text-green-400' : 'text-gray-400'}
            `} />
          </div>
          
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="
              flex-1 bg-transparent text-white placeholder-gray-400 
              py-4 pr-12 text-lg font-light
              focus:outline-none focus:ring-0
              disabled:opacity-50 disabled:cursor-not-allowed
            "
            autoComplete="off"
            spellCheck="false"
          />
          
          {value && (
            <button
              onClick={handleClear}
              className="
                absolute right-4 p-1 rounded-full
                text-gray-400 hover:text-white hover:bg-white/10
                transition-all duration-200
              "
              aria-label="Effacer la recherche"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      
      {/* Search suggestions could go here */}
      {isFocused && value && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-4 z-[9999]">
          <p className="text-sm text-gray-400 text-center">
            Appuyez sur Entrée pour rechercher &quot;{value}&quot;
          </p>
        </div>
      )}
    </div>
  );
}
