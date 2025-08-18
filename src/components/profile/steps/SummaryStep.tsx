'use client';

import { Resolver, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, User, MapPin, Building, Mail, Phone, Sprout, Truck, Users, Edit } from 'lucide-react';
import { summarySchema, type Summary, type ProfileCreationData } from '@/lib/validations/profile-creation';
import { cn } from '@/lib/utils';

interface SummaryStepProps {
  data: ProfileCreationData;
  onUpdate: (summary: Summary) => void;
  onSubmit: () => void;
  onBack: () => void;
  onEdit: (step: number) => void;
  isSubmitting?: boolean;
  className?: string;
}

export function SummaryStep({
  data,
  onUpdate,
  onSubmit,
  onBack,
  onEdit,
  isSubmitting = false,
  className
}: SummaryStepProps) {
  const form = useForm<Summary>({
    resolver: zodResolver(summarySchema) as Resolver<Summary, unknown, Summary>,
    defaultValues: {
      termsAccepted: data.summary?.termsAccepted ?? false,
      privacyAccepted: data.summary?.privacyAccepted ?? false,
      marketingConsent: data.summary?.marketingConsent ?? false,
    },
  });

  const handleSubmit = (formData: Summary) => {
    onUpdate(formData);
    onSubmit();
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

  const renderUserSpecificDetails = () => {
    if (data.profileType.userType === 'FARMER' && data.farmerDetails) {
      return (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
          <h4 className="font-medium text-emerald-900 mb-3 flex items-center">
            <Sprout className="w-4 h-4 mr-2" />
            Détails agricoles
          </h4>
          <div className="space-y-2 text-sm text-emerald-800">
            <p><span className="font-medium">Ferme :</span> {data.farmerDetails.farmName}</p>
            {data.farmerDetails.farmSizeHectares && (
              <p><span className="font-medium">Taille :</span> {data.farmerDetails.farmSizeHectares} hectares</p>
            )}
            <p><span className="font-medium">Produits :</span> {data.farmerDetails.mainProducts?.join(', ')}</p>
            {data.farmerDetails.bio && (
              <p><span className="font-medium">Description :</span> {data.farmerDetails.bio}</p>
            )}
          </div>
        </div>
      );
    }

    if (data.profileType.userType === 'TRANSPORTER' && data.transporterDetails) {
      return (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h4 className="font-medium text-blue-900 mb-3 flex items-center">
            <Truck className="w-4 h-4 mr-2" />
            Détails transport
          </h4>
          <div className="space-y-2 text-sm text-blue-800">
            <p><span className="font-medium">Zones :</span> {data.transporterDetails.serviceAreas?.join(', ')}</p>
            <p><span className="font-medium">Véhicules :</span> {data.transporterDetails.vehicleTypes?.join(', ')}</p>
            {data.transporterDetails.maxLoadKg && (
              <p><span className="font-medium">Capacité max :</span> {data.transporterDetails.maxLoadKg} kg</p>
            )}
            {data.transporterDetails.refrigeratedCapability && (
              <p className="text-blue-700">✓ Transport frigorifique disponible</p>
            )}
          </div>
        </div>
      );
    }

    if (data.profileType.userType === 'CLIENT' && data.clientDetails) {
      return (
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
          <h4 className="font-medium text-purple-900 mb-3 flex items-center">
            <Users className="w-4 h-4 mr-2" />
            Détails client
          </h4>
          <div className="space-y-2 text-sm text-purple-800">
            <p><span className="font-medium">Activité :</span> {data.clientDetails.businessType}</p>
            <p><span className="font-medium">Volume :</span> {data.clientDetails.volumeNeeds}</p>
            <p><span className="font-medium">Fréquence :</span> {data.clientDetails.deliveryFrequency}</p>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className={cn("max-w-3xl mx-auto", className)}>
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-emerald-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Récapitulatif de votre profil
        </h2>
        <p className="text-gray-300">
          Vérifiez vos informations avant de créer votre compte
        </p>
      </div>

      {/* Récapitulatif des informations */}
      <div className="space-y-6 mb-8">
        {/* Informations de base */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center">
              <User className="w-5 h-5 mr-2 text-emerald-600" />
              Informations de base
            </h3>
            <button
              type="button"
              onClick={() => onEdit(2)}
              className="text-emerald-600 hover:text-emerald-700 flex items-center text-sm font-medium"
            >
              <Edit className="w-4 h-4 mr-1" />
              Modifier
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-400">Type d&apos;utilisateur</p>
              <p className="font-medium">{getUserTypeLabel(data.profileType.userType)}</p>
            </div>
            <div>
              <p className="text-gray-400">Type de compte</p>
              <p className="font-medium">{getAccountTypeLabel(data.profileType.accountType)}</p>
            </div>
            <div>
              <p className="text-gray-400">Nom complet</p>
              <p className="font-medium">{data.personalInfo.firstName} {data.personalInfo.lastName}</p>
            </div>
            <div>
              <p className="text-gray-400">Nom d&apos;affichage</p>
              <p className="font-medium">{data.personalInfo.displayName}</p>
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2 text-gray-400" />
              <span className="font-medium">{data.personalInfo.email}</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2 text-gray-400" />
              <span className="font-medium">{data.personalInfo.phone}</span>
            </div>
          </div>
        </div>

        {/* Adresse */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-emerald-600" />
              Adresse
            </h3>
            <button
              type="button"
              onClick={() => onEdit(3)}
              className="text-emerald-600 hover:text-emerald-700 flex items-center text-sm font-medium"
            >
              <Edit className="w-4 h-4 mr-1" />
              Modifier
            </button>
          </div>
          
          <div className="text-sm">
            <p className="font-medium">{data.address.line1}</p>
            {data.address.line2 && <p>{data.address.line2}</p>}
            <p>{data.address.city}{data.address.region && `, ${data.address.region}`}</p>
            <p>{data.address.countryCode}</p>
          </div>
        </div>

        {/* Organisation (si applicable) */}
        {data.organization && (
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white flex items-center">
                <Building className="w-5 h-5 mr-2 text-emerald-600" />
                Organisation
              </h3>
              <button
                type="button"
                onClick={() => onEdit(3)}
                className="text-emerald-600 hover:text-emerald-700 flex items-center text-sm font-medium"
              >
                <Edit className="w-4 h-4 mr-1" />
                Modifier
              </button>
            </div>
            
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-400">Nom légal :</span> <span className="font-medium">{data.organization.legalName}</span></p>
              {data.organization.registrationNumber && (
                <p><span className="text-gray-400">N° d&apos;enregistrement :</span> <span className="font-medium">{data.organization.registrationNumber}</span></p>
              )}
              {data.organization.taxId && (
                <p><span className="text-gray-400">N° fiscal :</span> <span className="font-medium">{data.organization.taxId}</span></p>
              )}
            </div>
          </div>
        )}

        {/* Détails spécifiques */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">
              Détails de votre activité
            </h3>
            <button
              type="button"
              onClick={() => onEdit(3)}
              className="text-emerald-600 hover:text-emerald-700 flex items-center text-sm font-medium"
            >
              <Edit className="w-4 h-4 mr-1" />
              Modifier
            </button>
          </div>
          
          {renderUserSpecificDetails()}
        </div>
      </div>

      {/* Formulaire de confirmation */}
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Conditions et confirmations
          </h3>
          
          <div className="space-y-4">
            <label className="flex items-start space-x-3">
              <input
                type="checkbox"
                {...form.register('termsAccepted')}
                className={cn(
                  "mt-1 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500",
                  form.formState.errors.termsAccepted && "border-red-300"
                )}
              />
              <span className="text-sm text-gray-200">
                J&apos;accepte les{' '}
                <button type="button" className="text-emerald-600 hover:text-emerald-700 underline">
                  conditions d&apos;utilisation
                </button>{' '}
                de TerraMarket *
              </span>
            </label>
            {form.formState.errors.termsAccepted && (
              <p className="text-red-500 text-sm ml-6">
                {form.formState.errors.termsAccepted.message}
              </p>
            )}

            <label className="flex items-start space-x-3">
              <input
                type="checkbox"
                {...form.register('privacyAccepted')}
                className={cn(
                  "mt-1 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500",
                  form.formState.errors.privacyAccepted && "border-red-300"
                )}
              />
              <span className="text-sm text-gray-200">
                J&apos;accepte la{' '}
                <button type="button" className="text-emerald-600 hover:text-emerald-700 underline">
                  politique de confidentialité
                </button>{' '}
                *
              </span>
            </label>
            {form.formState.errors.privacyAccepted && (
              <p className="text-red-500 text-sm ml-6">
                {form.formState.errors.privacyAccepted.message}
              </p>
            )}

            <label className="flex items-start space-x-3">
              <input
                type="checkbox"
                {...form.register('marketingConsent')}
                className="mt-1 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-200">
                J&apos;accepte de recevoir des communications marketing de TerraMarket (optionnel)
              </span>
            </label>
          </div>
        </div>

        {/* Boutons de navigation */}
        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={onBack}
            disabled={isSubmitting}
            className="px-8 py-3 border border-gray-600 text-gray-300 font-medium rounded-xl hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Retour
          </button>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 bg-emerald-600 text-white font-medium text-sm rounded-full hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Création en cours...
              </>
            ) : (
              'Créer mon compte'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
