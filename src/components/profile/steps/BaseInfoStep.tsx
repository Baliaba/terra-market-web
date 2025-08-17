'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Phone, Building2, Users } from 'lucide-react';
import { baseInfoSchema, type BaseInfo } from '@/lib/validations/profile-creation';
import { cn } from '@/lib/utils';

interface BaseInfoStepProps {
  data: BaseInfo;
  onUpdate: (data: BaseInfo) => void;
  onNext: () => void;
  className?: string;
}

export function BaseInfoStep({ data, onUpdate, onNext, className }: BaseInfoStepProps) {
  const form = useForm<BaseInfo>({
    resolver: zodResolver(baseInfoSchema),
    defaultValues: data,
  });

  const userType = form.watch('userType');
  const accountType = form.watch('accountType');

  const handleSubmit = (formData: BaseInfo) => {
    onUpdate(formData);
    onNext();
  };

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case 'FARMER':
        return 'Agriculteur';
      case 'TRANSPORTER':
        return 'Transporteur';
      case 'CLIENT':
        return 'Client/Acheteur';
      default:
        return type;
    }
  };

  const getAccountTypeLabel = (type: string) => {
    switch (type) {
      case 'INDIVIDUAL':
        return 'Particulier';
      case 'COMPANY':
        return 'Entreprise';
      case 'COOPERATIVE':
        return 'Coopérative';
      default:
        return type;
    }
  };

  return (
    <div className={cn("max-w-2xl mx-auto", className)}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">
          Informations de base
        </h2>
        <p className="text-gray-300">
          Commençons par quelques informations essentielles sur votre profil
        </p>
      </div>

      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        {/* Type d'utilisateur */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-3">
            Quel est votre rôle sur TerraMarket ?
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['FARMER', 'TRANSPORTER', 'CLIENT'] as const).map((type) => (
              <label
                key={type}
                className={cn(
                  "relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-emerald-300",
                  userType === type
                    ? "border-emerald-500 bg-emerald-900/30"
                    : "border-gray-600 bg-gray-700"
                )}
              >
                <input
                  type="radio"
                  value={type}
                  {...form.register('userType')}
                  className="sr-only"
                />
                <div className="flex flex-col items-center text-center w-full">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center mb-2",
                      userType === type
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-100 text-gray-500"
                    )}
                  >
                    {type === 'FARMER' && <User className="w-4 h-4" />}
                    {type === 'TRANSPORTER' && <Building2 className="w-4 h-4" />}
                    {type === 'CLIENT' && <Users className="w-4 h-4" />}
                  </div>
                  <span className="text-sm font-medium text-white">
                    {getUserTypeLabel(type)}
                  </span>
                </div>
              </label>
            ))}
          </div>
          {form.formState.errors.userType && (
            <p className="text-red-500 text-sm mt-1">
              {form.formState.errors.userType.message}
            </p>
          )}
        </div>

        {/* Type de compte */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-3">
            Type de compte
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['INDIVIDUAL', 'COMPANY', 'COOPERATIVE'] as const).map((type) => (
              <label
                key={type}
                className={cn(
                  "relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-emerald-300",
                  accountType === type
                    ? "border-emerald-500 bg-emerald-900/30"
                    : "border-gray-600 bg-gray-700"
                )}
              >
                <input
                  type="radio"
                  value={type}
                  {...form.register('accountType')}
                  className="sr-only"
                />
                <div className="text-center w-full">
                  <span className="text-sm font-medium text-white">
                    {getAccountTypeLabel(type)}
                  </span>
                </div>
              </label>
            ))}
          </div>
          {form.formState.errors.accountType && (
            <p className="text-red-500 text-sm mt-1">
              {form.formState.errors.accountType.message}
            </p>
          )}
        </div>

        {/* Informations personnelles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Prénom *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="text"
                {...form.register('firstName')}
                className={cn(
                  "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
                  form.formState.errors.firstName ? "border-red-400" : "border-gray-600 bg-gray-700 text-white placeholder-gray-400"
                )}
                placeholder="Votre prénom"
              />
            </div>
            {form.formState.errors.firstName && (
              <p className="text-red-500 text-sm mt-1">
                {form.formState.errors.firstName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Nom de famille *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="text"
                {...form.register('lastName')}
                className={cn(
                  "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
                  form.formState.errors.lastName ? "border-red-400" : "border-gray-600 bg-gray-700 text-white placeholder-gray-400"
                )}
                placeholder="Votre nom de famille"
              />
            </div>
            {form.formState.errors.lastName && (
              <p className="text-red-500 text-sm mt-1">
                {form.formState.errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        {/* Nom d'affichage */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Nom d&apos;affichage *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              {...form.register('displayName')}
              className={cn(
                "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
                form.formState.errors.displayName ? "border-red-400" : "border-gray-600 bg-gray-700 text-white placeholder-gray-400"
              )}
              placeholder="Comment voulez-vous apparaître sur la plateforme ?"
            />
          </div>
          {form.formState.errors.displayName && (
            <p className="text-red-500 text-sm mt-1">
              {form.formState.errors.displayName.message}
            </p>
          )}
        </div>

        {/* Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="email"
                {...form.register('email')}
                className={cn(
                  "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
                  form.formState.errors.email ? "border-red-400" : "border-gray-600 bg-gray-700 text-white placeholder-gray-400"
                )}
                placeholder="votre@email.com"
              />
            </div>
            {form.formState.errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Téléphone *
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="tel"
                {...form.register('phone')}
                className={cn(
                  "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
                  form.formState.errors.phone ? "border-red-400" : "border-gray-600 bg-gray-700 text-white placeholder-gray-400"
                )}
                placeholder="+237 6XX XXX XXX"
              />
            </div>
            {form.formState.errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {form.formState.errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Bouton suivant */}
        <div className="flex justify-end pt-6">
          <button
            type="submit"
            className="px-6 py-2 bg-emerald-600 text-white font-medium text-sm rounded-full hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors"
          >
            Continuer
          </button>
        </div>
      </form>
    </div>
  );
}
