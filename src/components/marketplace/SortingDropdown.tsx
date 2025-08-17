'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { SortOption, SORT_OPTIONS } from '@/types/marketplace';

interface SortingDropdownProps {
  value: SortOption;
  onChange: (option: SortOption) => void;
}

export function SortingDropdown({ value, onChange }: SortingDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleOptionSelect = (option: SortOption) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex items-center gap-2 px-4 py-2 
          bg-white/10 hover:bg-white/20 
          border border-white/20 hover:border-white/30 
          rounded-xl text-gray-300 hover:text-white 
          transition-all duration-300 min-w-[160px]
        "
      >
        <span className="flex-1 text-left text-sm">
          {value.label}
        </span>
        <ChevronDown className={`
          w-4 h-4 transition-transform duration-200
          ${isOpen ? 'rotate-180' : ''}
        `} />
      </button>

      {isOpen && (
        <div className="
          absolute top-full right-0 mt-2 
          bg-gray-900/95 backdrop-blur-xl 
          border border-gray-700 rounded-xl 
          shadow-2xl z-[9999] min-w-[200px]
          overflow-hidden
        ">
          <div className="p-2">
            {SORT_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handleOptionSelect(option)}
                className={`
                  w-full flex items-center justify-between gap-3 
                  px-3 py-2 rounded-lg text-left text-sm
                  transition-all duration-200
                  ${value.value === option.value
                    ? 'bg-green-500/20 text-green-300'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }
                `}
              >
                <span>{option.label}</span>
                {value.value === option.value && (
                  <Check className="w-4 h-4 text-green-400" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
