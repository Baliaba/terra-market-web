'use client';

import { User, Mail, Phone, MapPin, Building, Calendar } from 'lucide-react';

interface ProfileInfoProps {
  readonly userProfile: any;
  readonly user: any;
}

export function ProfileInfo({ userProfile, user }: ProfileInfoProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case 'FARMER': return 'Agriculteur';
      case 'TRANSPORTER': return 'Transporteur';
      case 'CLIENT': return 'Client';
      default: return 'Utilisateur';
    }
  };

  const getAccountTypeLabel = (type: string) => {
    switch (type) {
      case 'INDIVIDUAL': return 'Particulier';
      case 'COMPANY': return 'Entreprise';
      case 'COOPERATIVE': return 'Coopérative';
      default: return 'Non spécifié';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center mb-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <User className="w-8 h-8 text-green-600" />
        </div>
        <div className="ml-4">
          <h3 className="text-xl font-bold text-gray-900">
            {userProfile?.display_name || `${userProfile?.first_name} ${userProfile?.last_name}` || 'Profil utilisateur'}
          </h3>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              {getUserTypeLabel(userProfile?.user_type)}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {getAccountTypeLabel(userProfile?.account_type)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Informations personnelles */}
        <div>
          <h4 className="text-lg font-medium text-gray-900 mb-4">Informations personnelles</h4>
          <div className="space-y-3">
            <div className="flex items-center">
              <Mail className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-sm text-gray-700">{userProfile?.email || user?.email}</span>
            </div>
            {userProfile?.phone && (
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-sm text-gray-700">{userProfile.phone}</span>
              </div>
            )}
            <div className="flex items-center">
              <Calendar className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-sm text-gray-700">
                Membre depuis {formatDate(user?.created_at || new Date().toISOString())}
              </span>
            </div>
          </div>
        </div>

        {/* Adresse */}
        <div>
          <h4 className="text-lg font-medium text-gray-900 mb-4">Adresse</h4>
          {userProfile?.address_line1 ? (
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
              <div className="text-sm text-gray-700">
                <div>{userProfile.address_line1}</div>
                {userProfile.address_line2 && <div>{userProfile.address_line2}</div>}
                <div>
                  {userProfile.address_city}
                  {userProfile.address_postal_code && `, ${userProfile.address_postal_code}`}
                </div>
                {userProfile.address_region && <div>{userProfile.address_region}</div>}
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">Adresse non renseignée</p>
          )}
        </div>

        {/* Organisation (si applicable) */}
        {userProfile?.organization_name && (
          <div className="md:col-span-2">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Organisation</h4>
            <div className="flex items-start">
              <Building className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
              <div className="text-sm text-gray-700">
                <div className="font-medium">{userProfile.organization_name}</div>
                {userProfile.organization_legal_form && (
                  <div className="text-gray-500">{userProfile.organization_legal_form}</div>
                )}
                {userProfile.organization_registration_number && (
                  <div className="text-gray-500">N° {userProfile.organization_registration_number}</div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex space-x-3">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
            Modifier le profil
          </button>
          <button className="bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 hover:bg-gray-50 transition-colors">
            Paramètres de confidentialité
          </button>
        </div>
      </div>
    </div>
  );
}
