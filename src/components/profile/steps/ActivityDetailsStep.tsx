'use client';

import { Resolver, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MapPin, Building, Truck, Sprout, Users, ChevronDown } from 'lucide-react';
import {
  addressSchema,
  organizationSchema,
  farmerDetailsSchema,
  transporterDetailsSchema,
  clientDetailsSchema,
  PRODUCT_CATEGORIES,
  VEHICLE_TYPES,
  CERTIFICATION_TYPES,
  CAMEROON_REGIONS,
  type Address,
  type Organization,
  type FarmerDetails,
  type TransporterDetails,
  type ClientDetails,
  type ProfileType,
  type PersonalInfo
} from '@/lib/validations/profile-creation';
import { cn } from '@/lib/utils';

interface ActivityDetailsStepProps {
  profileType: ProfileType;
  personalInfo: PersonalInfo;
  address: Address;
  organization?: Organization;
  farmerDetails?: FarmerDetails;
  transporterDetails?: TransporterDetails;
  clientDetails?: ClientDetails;
  onUpdate: (data: {
    address: Address;
    organization?: Organization;
    farmerDetails?: FarmerDetails;
    transporterDetails?: TransporterDetails;
    clientDetails?: ClientDetails;
  }) => void;
  onNext: () => void;
  onBack: () => void;
  className?: string;
}

export function ActivityDetailsStep({
  profileType,
  personalInfo,
  address,
  organization,
  farmerDetails,
  transporterDetails,
  clientDetails,
  onUpdate,
  onNext,
  onBack,
  className
}: ActivityDetailsStepProps) {
  const addressForm = useForm<Address>({
    resolver: zodResolver(addressSchema) as Resolver<Address, unknown, Address>,
    defaultValues: address,
  });

  const organizationForm = useForm<Organization>({
    resolver: zodResolver(organizationSchema),
    defaultValues: organization,
  });
  const farmerForm = useForm<FarmerDetails>({
    resolver: zodResolver(farmerDetailsSchema) as Resolver<FarmerDetails, unknown, FarmerDetails>,
    defaultValues: farmerDetails,
  });
  const transporterForm = useForm<TransporterDetails>({
    resolver: zodResolver(transporterDetailsSchema) as Resolver<TransporterDetails, unknown, TransporterDetails>,
    defaultValues: transporterDetails,
  });
  const clientForm = useForm<ClientDetails>({
    resolver: zodResolver(clientDetailsSchema) as Resolver<ClientDetails, unknown, ClientDetails>,
    defaultValues: clientDetails,
  });

  const needsOrganization = profileType.accountType === 'COMPANY' || profileType.accountType === 'COOPERATIVE';

  const handleSubmit = async () => {
    const addressValid = await addressForm.trigger();
    const organizationValid = needsOrganization ? await organizationForm.trigger() : true;
    
    let userDetailsValid = true;
    let userDetails = {};

    // Validation spécifique selon le type d'utilisateur
    if (profileType.userType === 'FARMER') {
      userDetailsValid = await farmerForm.trigger();
      if (userDetailsValid) {
        userDetails = { farmerDetails: farmerForm.getValues() };
      }
    } else if (profileType.userType === 'TRANSPORTER') {
      userDetailsValid = await transporterForm.trigger();
      if (userDetailsValid) {
        userDetails = { transporterDetails: transporterForm.getValues() };
      }
    } else if (profileType.userType === 'CLIENT') {
      userDetailsValid = await clientForm.trigger();
      if (userDetailsValid) {
        userDetails = { clientDetails: clientForm.getValues() };
      }
    }

    if (addressValid && organizationValid && userDetailsValid) {
      onUpdate({
        address: addressForm.getValues(),
        organization: needsOrganization ? organizationForm.getValues() : undefined,
        ...userDetails,
      });
      onNext();
    }
  };

  const renderFarmerDetails = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white flex items-center">
        <Sprout className="w-5 h-5 mr-2 text-emerald-600" />
        Détails de votre activité agricole
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-200 mb-2">
          Nom de votre exploitation *
        </label>
        <input
          type="text"
          {...farmerForm.register('farmName')}
          className={cn(
            "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
            farmerForm.formState.errors.farmName ? "border-red-400" : "border-gray-300"
          )}
          placeholder="Exploitation des Collines Vertes"
        />
        {farmerForm.formState.errors.farmName && (
          <p className="text-red-500 text-sm mt-1">
            {farmerForm.formState.errors.farmName.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-200 mb-2">
          Taille de l&apos;exploitation (hectares)
        </label>
        <input
          type="number"
          step="0.1"
          {...farmerForm.register('farmSizeHectares', { valueAsNumber: true })}
          className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          placeholder="2.5"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-200 mb-3">
          Principaux produits *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {PRODUCT_CATEGORIES.map((category) => (
            <label key={category.value} className="flex items-center space-x-2">
              <input
                type="checkbox"
                value={category.value}
                {...farmerForm.register('mainProducts')}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-200">{category.label}</span>
            </label>
          ))}
        </div>
        {farmerForm.formState.errors.mainProducts && (
          <p className="text-red-500 text-sm mt-1">
            {farmerForm.formState.errors.mainProducts.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-200 mb-2">
          Description de votre activité
        </label>
        <textarea
          {...farmerForm.register('bio')}
          rows={3}
          className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          placeholder="Décrivez brièvement votre exploitation et vos méthodes de production..."
        />
      </div>
    </div>
  );

  const renderTransporterDetails = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white flex items-center">
        <Truck className="w-5 h-5 mr-2 text-emerald-600" />
        Détails de votre service de transport
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-200 mb-3">
          Zones de service *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {CAMEROON_REGIONS.map((region) => (
            <label key={region.value} className="flex items-center space-x-2">
              <input
                type="checkbox"
                value={region.value}
                {...transporterForm.register('serviceAreas')}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-200">{region.label}</span>
            </label>
          ))}
        </div>
        {transporterForm.formState.errors.serviceAreas && (
          <p className="text-red-500 text-sm mt-1">
            {transporterForm.formState.errors.serviceAreas.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-200 mb-3">
          Types de véhicules *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {VEHICLE_TYPES.map((vehicle) => (
            <label key={vehicle.value} className="flex items-center space-x-2">
              <input
                type="checkbox"
                value={vehicle.value}
                {...transporterForm.register('vehicleTypes')}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-200">{vehicle.label}</span>
            </label>
          ))}
        </div>
        {transporterForm.formState.errors.vehicleTypes && (
          <p className="text-red-500 text-sm mt-1">
            {transporterForm.formState.errors.vehicleTypes.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Capacité maximale (kg)
          </label>
          <input
            type="number"
            {...transporterForm.register('maxLoadKg', { valueAsNumber: true })}
            className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
            placeholder="1000"
          />
        </div>

        <div className="flex items-center space-x-2 pt-8">
          <input
            type="checkbox"
            {...transporterForm.register('refrigeratedCapability')}
            className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
          />
          <label className="text-sm text-gray-200">
            Transport frigorifique disponible
          </label>
        </div>
      </div>
    </div>
  );

  const renderClientDetails = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white flex items-center">
        <Users className="w-5 h-5 mr-2 text-emerald-600" />
        Détails de votre activité
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-200 mb-2">
          Type d&apos;activité *
        </label>
        <input
          type="text"
          {...clientForm.register('businessType')}
          className={cn(
            "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
            clientForm.formState.errors.businessType ? "border-red-400" : "border-gray-300"
          )}
          placeholder="Restaurant, supérette, grossiste..."
        />
        {clientForm.formState.errors.businessType && (
          <p className="text-red-500 text-sm mt-1">
            {clientForm.formState.errors.businessType.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Volume de besoins *
          </label>
          <select
            {...clientForm.register('volumeNeeds')}
            className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          >
            <option value="">Sélectionnez...</option>
            <option value="SMALL">Petit (&lt; 100 kg/semaine)</option>
            <option value="MEDIUM">Moyen (100-500 kg/semaine)</option>
            <option value="LARGE">Important (&gt; 500 kg/semaine)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Fréquence de livraison *
          </label>
          <select
            {...clientForm.register('deliveryFrequency')}
            className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
          >
            <option value="">Sélectionnez...</option>
            <option value="DAILY">Quotidienne</option>
            <option value="WEEKLY">Hebdomadaire</option>
            <option value="MONTHLY">Mensuelle</option>
            <option value="OCCASIONAL">Occasionnelle</option>
          </select>
        </div>
      </div>
    </div>
  );

  return (
    <div className={cn("max-w-3xl mx-auto", className)}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">
          Détails de votre activité
        </h2>
        <p className="text-gray-300">
          Aidez-nous à mieux comprendre votre activité et vos besoins
        </p>
      </div>

      <div className="space-y-8">
        {/* Adresse */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-emerald-600" />
            Votre adresse
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Adresse principale *
              </label>
              <input
                type="text"
                {...addressForm.register('line1')}
                className={cn(
                  "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
                  addressForm.formState.errors.line1 ? "border-red-400" : "border-gray-300"
                )}
                placeholder="123 Avenue de la Paix"
              />
              {addressForm.formState.errors.line1 && (
                <p className="text-red-500 text-sm mt-1">
                  {addressForm.formState.errors.line1.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Ville *
                </label>
                <input
                  type="text"
                  {...addressForm.register('city')}
                  className={cn(
                    "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
                    addressForm.formState.errors.city ? "border-red-400" : "border-gray-300"
                  )}
                  placeholder="Douala"
                />
                {addressForm.formState.errors.city && (
                  <p className="text-red-500 text-sm mt-1">
                    {addressForm.formState.errors.city.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Région
                </label>
                <select
                  {...addressForm.register('region')}
                  className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                >
                  <option value="">Sélectionnez une région</option>
                  {CAMEROON_REGIONS.map((region) => (
                    <option key={region.value} value={region.value}>
                      {region.label}
                    </option>
                  ))}
                </select>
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
                    "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors",
                    organizationForm.formState.errors.legalName ? "border-red-400" : "border-gray-300"
                  )}
                  placeholder="Coopérative Agricole des Montagnes SARL"
                />
                {organizationForm.formState.errors.legalName && (
                  <p className="text-red-500 text-sm mt-1">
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

        {/* Détails spécifiques selon le type d'utilisateur */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
          {profileType.userType === 'FARMER' && renderFarmerDetails()}
          {profileType.userType === 'TRANSPORTER' && renderTransporterDetails()}
          {profileType.userType === 'CLIENT' && renderClientDetails()}
        </div>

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
