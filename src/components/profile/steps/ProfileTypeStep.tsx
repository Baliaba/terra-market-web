'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { User, Building2, Users, Truck, Sprout, ShoppingCart } from 'lucide-react';
import { profileTypeSchema, type ProfileType } from '@/lib/validations/profile-creation';
import { cn } from '@/lib/utils';

interface ProfileTypeStepProps {
  data: ProfileType;
  onUpdate: (data: ProfileType) => void;
  onNext: () => void;
  className?: string;
}

export function ProfileTypeStep({ data, onUpdate, onNext, className }: ProfileTypeStepProps) {
  const form = useForm<ProfileType>({
    resolver: zodResolver(profileTypeSchema),
    defaultValues: data,
  });

  const userType = form.watch('userType');
  const accountType = form.watch('accountType');

  // Obtenir les types de comptes disponibles selon le profil
  const getAvailableAccountTypes = (userType: string) => {
    switch (userType) {
      case 'FARMER':
        return ['INDIVIDUAL', 'COOPERATIVE'] as const;
      case 'TRANSPORTER':
        return ['INDIVIDUAL', 'COMPANY'] as const;
      case 'CLIENT':
        return ['INDIVIDUAL', 'COMPANY'] as const;
      default:
        return ['INDIVIDUAL', 'COMPANY', 'COOPERATIVE'] as const;
    }
  };

  // Réinitialiser le type de compte si il n'est plus disponible
  useEffect(() => {
    if (userType && accountType) {
      const availableTypes = getAvailableAccountTypes(userType);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (!availableTypes.includes(accountType as any)) {
        form.setValue('accountType', availableTypes[0]);
      }
    }
  }, [userType, accountType, form]);

  const handleSubmit = (formData: ProfileType) => {
    onUpdate(formData);
    onNext();
  };

  const getUserTypeInfo = (type: string) => {
    switch (type) {
      case 'FARMER':
        return {
          label: 'Agriculteur',
          description: 'Je produis et vends des produits agricoles',
          icon: Sprout,
          color: 'emerald'
        };
      case 'TRANSPORTER':
        return {
          label: 'Transporteur',
          description: 'Je transporte des produits agricoles',
          icon: Truck,
          color: 'blue'
        };
      case 'CLIENT':
        return {
          label: 'Client/Acheteur',
          description: 'J\'achète des produits agricoles',
          icon: ShoppingCart,
          color: 'purple'
        };
      default:
        return {
          label: type,
          description: '',
          icon: User,
          color: 'gray'
        };
    }
  };

  const getAccountTypeInfo = (type: string) => {
    switch (type) {
      case 'INDIVIDUAL':
        return {
          label: 'Particulier',
          description: 'Personne physique'
        };
      case 'COMPANY':
        return {
          label: 'Entreprise',
          description: 'Société commerciale'
        };
      case 'COOPERATIVE':
        return {
          label: 'Coopérative',
          description: 'Organisation collective'
        };
      default:
        return {
          label: type,
          description: ''
        };
    }
  };

  return (
    <div className={cn("max-w-4xl mx-auto", className)}>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">
          Quel type de profil souhaitez-vous créer ?
        </h2>
        <p className="text-gray-300 text-lg">
          Choisissez le type de profil qui correspond le mieux à votre activité sur TerraMarket
        </p>
      </div>

      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-10">
        {/* Type d'utilisateur */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6 text-center">
            Votre rôle sur TerraMarket
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(['FARMER', 'TRANSPORTER', 'CLIENT'] as const).map((type) => {
              const info = getUserTypeInfo(type);
              const Icon = info.icon;
              
              return (
                                  <label
                    key={type}
                    className={cn(
                      "relative flex flex-col items-center p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-emerald-400 group",
                      userType === type
                        ? "border-emerald-500 bg-emerald-900/30 ring-2 ring-emerald-500/20"
                        : "border-gray-600 bg-gray-800 hover:bg-gray-750"
                    )}
                  >
                    <input
                      type="radio"
                      value={type}
                      {...form.register('userType')}
                      className="sr-only"
                    />
                    
                    <div
                      className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all duration-200",
                        userType === type
                          ? "bg-emerald-500 text-white"
                          : "bg-gray-700 text-gray-400 group-hover:bg-gray-600"
                      )}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    
                    <h4 className="text-base font-semibold text-white mb-1">
                      {info.label}
                    </h4>
                    
                    <p className="text-gray-400 text-center text-xs">
                      {info.description}
                    </p>
                  
                                      {userType === type && (
                      <div className="absolute top-3 right-3">
                        <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                      </div>
                    )}
                </label>
              );
            })}
          </div>
          {form.formState.errors.userType && (
            <p className="text-red-400 text-sm mt-4 text-center">
              {form.formState.errors.userType.message}
            </p>
          )}
        </div>

        {/* Type de compte */}
        {userType && (
          <div className="animate-in slide-in-from-bottom-4 duration-300">
            <h3 className="text-xl font-semibold text-white mb-6 text-center">
              Type de compte
            </h3>
            <div className={cn(
              "grid gap-6",
              getAvailableAccountTypes(userType).length === 2 
                ? "grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto" 
                : "grid-cols-1 md:grid-cols-3"
            )}>
              {getAvailableAccountTypes(userType).map((type) => {
                const info = getAccountTypeInfo(type);
                
                return (
                  <label
                    key={type}
                    className={cn(
                      "relative flex flex-col items-center p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-emerald-400 group",
                      accountType === type
                        ? "border-emerald-500 bg-emerald-900/30 ring-2 ring-emerald-500/20"
                        : "border-gray-600 bg-gray-800 hover:bg-gray-750"
                    )}
                  >
                    <input
                      type="radio"
                      value={type}
                      {...form.register('accountType')}
                      className="sr-only"
                    />
                    
                    <div
                      className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all duration-200",
                        accountType === type
                          ? "bg-emerald-500 text-white"
                          : "bg-gray-700 text-gray-400 group-hover:bg-gray-600"
                      )}
                    >
                      {type === 'INDIVIDUAL' && <User className="w-6 h-6" />}
                      {type === 'COMPANY' && <Building2 className="w-6 h-6" />}
                      {type === 'COOPERATIVE' && <Users className="w-6 h-6" />}
                    </div>
                    
                    <h4 className="text-base font-semibold text-white mb-1">
                      {info.label}
                    </h4>
                    
                    <p className="text-gray-400 text-center text-xs">
                      {info.description}
                    </p>
                    
                    {accountType === type && (
                      <div className="absolute top-3 right-3">
                        <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                      </div>
                    )}
                  </label>
                );
              })}
            </div>
            {form.formState.errors.accountType && (
              <p className="text-red-400 text-sm mt-4 text-center">
                {form.formState.errors.accountType.message}
              </p>
            )}
          </div>
        )}

        {/* Bouton suivant */}
        {userType && accountType && (
          <div className="flex justify-center pt-8 animate-in slide-in-from-bottom-4 duration-300">
            <button
              type="submit"
              className="px-6 py-2 bg-emerald-600 text-white font-medium text-sm rounded-full hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors"
            >
              Continuer
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
