'use client';

import { useState, useCallback } from 'react';
import { X } from 'lucide-react';
import { Stepper, type StepperStep } from './Stepper';
import { ProfileTypeStep } from './steps/ProfileTypeStep';
import { PersonalInfoStep } from './steps/PersonalInfoStep';
import { ActivityDetailsStep } from './steps/ActivityDetailsStep';
import { SummaryStep } from './steps/SummaryStep';
import type {
  ProfileCreationData,
  ProfileType,
  PersonalInfo,
  Address,
  Organization,
  FarmerDetails,
  TransporterDetails,
  ClientDetails,
  Summary
} from '@/lib/validations/profile-creation';
import { cn } from '@/lib/utils';

interface ProfileCreationProps {
  readonly preselectedRole?: 'FARMER' | 'TRANSPORTER' | 'CLIENT';
  readonly onSuccess?: (data: ProfileCreationData) => void;
  readonly onCancel?: () => void;
  readonly className?: string;
}

const STEPS: StepperStep[] = [
  {
    id: 'profile-type',
    title: 'Type de profil',
    description: 'Choisissez votre rôle',
  },
  {
    id: 'personal-info',
    title: 'Informations personnelles',
    description: 'Vos données de contact',
  },
  {
    id: 'activity-details',
    title: 'Détails d\'activité',
    description: 'Votre activité et adresse',
  },
  {
    id: 'summary',
    title: 'Récapitulatif',
    description: 'Vérification et confirmation',
  },
];

export function ProfileCreation({ preselectedRole, onSuccess, onCancel, className }: ProfileCreationProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // État des données du formulaire
  const [formData, setFormData] = useState<Partial<ProfileCreationData>>({
    profileType: {
      userType: preselectedRole || 'FARMER',
      accountType: 'INDIVIDUAL',
    },
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      displayName: '',
    },
    address: {
      line1: '',
      line2: '',
      city: '',
      region: '',
      postalCode: '',
      countryCode: 'CM',
    },
    summary: {
      termsAccepted: false,
      privacyAccepted: false,
      marketingConsent: false,
    },
  });

  // Gestionnaires pour chaque étape
  const handleProfileTypeUpdate = useCallback((data: ProfileType) => {
    setFormData(prev => ({ ...prev, profileType: data }));
  }, []);

  const handlePersonalInfoUpdate = useCallback((data: { personalInfo: PersonalInfo; organization?: Organization }) => {
    setFormData(prev => ({ ...prev, ...data }));
  }, []);

  const handleActivityDetailsUpdate = useCallback((data: {
    address: Address;
    organization?: Organization;
    farmerDetails?: FarmerDetails;
    transporterDetails?: TransporterDetails;
    clientDetails?: ClientDetails;
  }) => {
    setFormData(prev => ({ ...prev, ...data }));
  }, []);

  const handleSummaryUpdate = useCallback((data: Summary) => {
    setFormData(prev => ({ ...prev, summary: data }));
  }, []);

  // Navigation
  const handleNext = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  }, []);

  const handleBack = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

  const handleGoToStep = useCallback((step: number) => {
    setCurrentStep(step);
  }, []);

  // Soumission finale
  const handleSubmit = useCallback(async () => {
    if (!formData.profileType || !formData.personalInfo || !formData.address || !formData.summary) {
      console.error('Données manquantes pour la soumission');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulation d'appel API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const completeData: ProfileCreationData = {
        profileType: formData.profileType,
        personalInfo: formData.personalInfo,
        address: formData.address,
        organization: formData.organization,
        farmerDetails: formData.farmerDetails,
        transporterDetails: formData.transporterDetails,
        clientDetails: formData.clientDetails,
        summary: formData.summary,
      };

      console.log('Données du profil à soumettre:', completeData);
      
      // Appeler le callback de succès si fourni
      onSuccess?.(completeData);
      
      // Afficher un message de succès ou rediriger
      alert('Profil créé avec succès !');
      
    } catch (error) {
      console.error('Erreur lors de la création du profil:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, onSuccess]);

  // Gestion de l'annulation
  const handleCancel = useCallback(() => {
    if (window.confirm('Êtes-vous sûr de vouloir annuler ? Toutes vos données seront perdues.')) {
      onCancel?.();
    }
  }, [onCancel]);

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ProfileTypeStep
            data={formData.profileType!}
            onUpdate={handleProfileTypeUpdate}
            onNext={handleNext}
          />
        );
      
      case 2:
        return (
          <PersonalInfoStep
            profileType={formData.profileType!}
            personalInfo={formData.personalInfo!}
            organization={formData.organization}
            onUpdate={handlePersonalInfoUpdate}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      
      case 3:
        return (
          <ActivityDetailsStep
            profileType={formData.profileType!}
            personalInfo={formData.personalInfo!}
            address={formData.address!}
            organization={formData.organization}
            farmerDetails={formData.farmerDetails}
            transporterDetails={formData.transporterDetails}
            clientDetails={formData.clientDetails}
            onUpdate={handleActivityDetailsUpdate}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      
      case 4:
        return (
          <SummaryStep
            data={formData as ProfileCreationData}
            onUpdate={handleSummaryUpdate}
            onSubmit={handleSubmit}
            onBack={handleBack}
            onEdit={handleGoToStep}
            isSubmitting={isSubmitting}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={cn("min-h-screen py-8 px-4 relative", className)}>
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: "url('/vision-bg.jpg')",
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gray-900/60" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* En-tête avec bouton d'annulation */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Créer votre profil TerraMarket
            </h1>
            <p className="text-gray-300 mt-2">
              Rejoignez notre communauté agricole en quelques étapes simples
            </p>
          </div>
          
          {onCancel && (
            <button
              onClick={handleCancel}
              className="p-2 border-radius-full border text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-colors"
              aria-label="Annuler"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Stepper */}
        <div className="mb-12 w-full">
          <Stepper steps={STEPS} currentStep={currentStep} />
        </div>

        {/* Contenu de l'étape actuelle */}
        <div className="bg-gray-800 rounded-2xl shadow-sm border border-gray-700 p-8">
          {renderCurrentStep()}
        </div>

        {/* Indicateur de progression */}
        <div className="mt-8 text-center">
          <div className="text-sm text-gray-400">
            Étape {currentStep} sur {STEPS.length}
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2 mt-2 max-w-md mx-auto">
            <div
              className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${(currentStep / STEPS.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCreation;
