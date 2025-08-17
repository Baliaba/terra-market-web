'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Phone, Building, Lock } from 'lucide-react';
import { personalInfoSchema, organizationSchema, type PersonalInfo, type Organization, type ProfileType } from '@/lib/validations/profile-creation';
import { cn } from '@/lib/utils';

interface PersonalInfoStepProps {
  profileType: ProfileType;
  personalInfo: PersonalInfo;
  organization?: Organization;
  onUpdate: (data: { personalInfo: PersonalInfo; organization?: Organization }) => void;
  onNext: () => void;
  onBack: () => void;
  className?: string;
}

export function PersonalInfoStep({ 
  profileType, 
  personalInfo, 
  organization, 
  onUpdate, 
  onNext, 
  onBack, 
  className 
}: PersonalInfoStepProps) {
  const personalForm = useForm<PersonalInfo>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: personalInfo,
  });

  const organizationForm = useForm<Organization>({
    resolver: zodResolver(organizationSchema),
    defaultValues: organization,
  });

  const needsOrganization = profileType.accountType === 'COMPANY' || profileType.accountType === 'COOPERATIVE';

  const handleSubmit = async () => {
    const personalValid = await personalForm.trigger();
    const organizationValid = needsOrganization ? await organizationForm.trigger() : true;

    if (personalValid && organizationValid) {
      onUpdate({
        personalInfo: personalForm.getValues(),
        organization: needsOrganization ? organizationForm.getValues() : undefined,
      });
      onNext();
    }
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
    <div className={cn("max-w-3xl mx-auto", className)}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">
          Informations personnelles
        </h2>
        <p className="text-gray-300">
          Complétez vos informations pour votre profil {getUserTypeLabel(profileType.userType)} ({getAccountTypeLabel(profileType.accountType)})
        </p>
      </div>

      <div className="space-y-8">
        {/* Informations personnelles */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
            <User className="w-5 h-5 mr-2 text-emerald-600" />
            Vos informations
          </h3>

          <div className="space-y-6">
            {/* Nom et prénom */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Prénom *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input
                    type="text"
                    {...personalForm.register('firstName')}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                      personalForm.formState.errors.firstName ? "border-red-400" : "border-gray-600"
                    )}
                    placeholder="Votre prénom"
                  />
                </div>
                {personalForm.formState.errors.firstName && (
                  <p className="text-red-400 text-sm mt-1">
                    {personalForm.formState.errors.firstName.message}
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
                    {...personalForm.register('lastName')}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                      personalForm.formState.errors.lastName ? "border-red-400" : "border-gray-600"
                    )}
                    placeholder="Votre nom de famille"
                  />
                </div>
                {personalForm.formState.errors.lastName && (
                  <p className="text-red-400 text-sm mt-1">
                    {personalForm.formState.errors.lastName.message}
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
                  {...personalForm.register('displayName')}
                  className={cn(
                    "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                    personalForm.formState.errors.displayName ? "border-red-400" : "border-gray-600"
                  )}
                  placeholder="Comment voulez-vous apparaître sur la plateforme ?"
                />
              </div>
              {personalForm.formState.errors.displayName && (
                <p className="text-red-400 text-sm mt-1">
                  {personalForm.formState.errors.displayName.message}
                </p>
              )}
            </div>

            {/* Mot de passe */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Mot de passe *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input
                    type="password"
                    {...personalForm.register('password')}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                      personalForm.formState.errors.password ? "border-red-400" : "border-gray-600"
                    )}
                    placeholder="••••••••"
                  />
                </div>
                {personalForm.formState.errors.password && (
                  <p className="text-red-400 text-sm mt-1">
                    {personalForm.formState.errors.password.message}
                  </p>
                )}
                <p className="text-xs text-gray-400 mt-1">
                  Minimum 6 caractères avec majuscule, minuscule et chiffre
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Confirmer le mot de passe *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input
                    type="password"
                    {...personalForm.register('confirmPassword')}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                      personalForm.formState.errors.confirmPassword ? "border-red-400" : "border-gray-600"
                    )}
                    placeholder="••••••••"
                  />
                </div>
                {personalForm.formState.errors.confirmPassword && (
                  <p className="text-red-400 text-sm mt-1">
                    {personalForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>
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
                    {...personalForm.register('email')}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                      personalForm.formState.errors.email ? "border-red-400" : "border-gray-600"
                    )}
                    placeholder="votre@email.com"
                  />
                </div>
                {personalForm.formState.errors.email && (
                  <p className="text-red-400 text-sm mt-1">
                    {personalForm.formState.errors.email.message}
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
                    {...personalForm.register('phone')}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                      personalForm.formState.errors.phone ? "border-red-400" : "border-gray-600"
                    )}
                    placeholder="+237 6XX XXX XXX"
                  />
                </div>
                {personalForm.formState.errors.phone && (
                  <p className="text-red-400 text-sm mt-1">
                    {personalForm.formState.errors.phone.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Informations d'organisation si nécessaire */}
        {needsOrganization && (
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
              <Building className="w-5 h-5 mr-2 text-emerald-600" />
              Informations de l&apos;organisation
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Nom légal de l&apos;organisation *
                </label>
                <input
                  type="text"
                  {...organizationForm.register('legalName')}
                  className={cn(
                    "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                    organizationForm.formState.errors.legalName ? "border-red-400" : "border-gray-600"
                  )}
                  placeholder="Coopérative Agricole des Montagnes SARL"
                />
                {organizationForm.formState.errors.legalName && (
                  <p className="text-red-400 text-sm mt-1">
                    {organizationForm.formState.errors.legalName.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Numéro d&apos;enregistrement
                  </label>
                  <input
                    type="text"
                    {...organizationForm.register('registrationNumber')}
                    className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="RC/DLA/2023/B/XXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Numéro fiscal
                  </label>
                  <input
                    type="text"
                    {...organizationForm.register('taxId')}
                    className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="M051234567890X"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Boutons de navigation */}
        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={onBack}
            className="px-8 py-3 border border-gray-600 text-gray-300 font-medium rounded-xl hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            Retour
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2 bg-emerald-600 text-white font-medium text-sm rounded-full hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors"
          >
            Continuer
          </button>
        </div>
      </div>
    </div>
  );
}
