'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { User, Mail, Phone, MapPin, Building, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [userProfile, setUserProfile] = useState<Record<string, any> | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/signin');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      fetchUserProfile();
    }
  }, [user]); // fetchUserProfile is stable as it doesn't depend on external state

  const fetchUserProfile = async () => {
    try {
      const response = await fetch(`/api/profiles?userId=${user?.id}`);
      if (response.ok) {
        const data = await response.json();
        setUserProfile(data.profile);
      }
    } catch (error) {
      console.error('Erreur lors de la récupération du profil:', error);
    } finally {
      setProfileLoading(false);
    }
  };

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

  if (loading || profileLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre profil...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="font-sans min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section with Background */}
      <section className="relative overflow-hidden pt-20">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/hero-farmer.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(34,197,94,0.2)_0%,transparent_60%)]" />
        </div>
        
        {/* Header Content */}
        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
          <Link href="/" className="inline-flex items-center text-gray-300 hover:text-white transition-colors mb-8 group">
            <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
            Retour à l&apos;accueil
          </Link>
          
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Mon{" "}
              <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                Profil
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Gérez vos informations personnelles et vos préférences de compte
            </p>
          </div>
        </div>
      </section>

      <main className="relative -mt-8 pb-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* Profile Hero Card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border border-gray-700/50 shadow-2xl mb-8">
            {/* Decorative background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_50%_0%,rgba(34,197,94,0.1)_0%,transparent_50%)]" />
            
            <div className="relative p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-xl">
                    <User className="w-12 h-12 md:w-16 md:h-16 text-white" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-gray-900 flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                </div>
                
                {/* Profile Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {userProfile?.display_name || `${userProfile?.first_name} ${userProfile?.last_name}` || 'Profil utilisateur'}
                  </h2>
                  <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6">
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-green-500/20 text-green-300 border border-green-500/30 backdrop-blur-sm">
                      {getUserTypeLabel(userProfile?.user_type)}
                    </span>
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30 backdrop-blur-sm">
                      {getAccountTypeLabel(userProfile?.account_type)}
                    </span>
                  </div>
                  <p className="text-gray-300 text-lg">
                    Membre depuis {formatDate(user?.created_at || new Date().toISOString())}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Information Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Personal Information Card */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mr-4">
                    <User className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Informations personnelles</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center p-4 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-gray-600/50 transition-colors">
                    <Mail className="w-5 h-5 text-gray-400 mr-4 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-400 mb-1">Email</p>
                      <p className="text-white truncate">{userProfile?.email || user?.email}</p>
                    </div>
                  </div>
                  
                  {userProfile?.phone && (
                    <div className="flex items-center p-4 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-gray-600/50 transition-colors">
                      <Phone className="w-5 h-5 text-gray-400 mr-4 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-400 mb-1">Téléphone</p>
                        <p className="text-white">{userProfile.phone}</p>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center p-4 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-gray-600/50 transition-colors">
                    <Calendar className="w-5 h-5 text-gray-400 mr-4 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-400 mb-1">Membre depuis</p>
                      <p className="text-white">{formatDate(user?.created_at || new Date().toISOString())}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Address Card */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Adresse</h3>
                </div>
                
                {userProfile?.address_line1 ? (
                  <div className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-gray-600/50 transition-colors">
                    <div className="space-y-2">
                      <p className="text-white font-medium">{userProfile.address_line1}</p>
                      {userProfile.address_line2 && <p className="text-gray-300">{userProfile.address_line2}</p>}
                      <p className="text-gray-300">
                        {userProfile.address_city}
                        {userProfile.address_postal_code && `, ${userProfile.address_postal_code}`}
                      </p>
                      {userProfile.address_region && <p className="text-gray-400">{userProfile.address_region}</p>}
                    </div>
                  </div>
                ) : (
                  <div className="p-6 bg-gray-800/30 rounded-xl border border-gray-700/30 border-dashed">
                    <p className="text-gray-500 italic text-center">Adresse non renseignée</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Organization Card (if applicable) */}
          {userProfile?.organization_name && (
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mr-4">
                    <Building className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Organisation</h3>
                </div>
                
                <div className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <div className="space-y-3">
                    <p className="text-xl font-semibold text-white">{userProfile.organization_name}</p>
                    {userProfile.organization_legal_form && (
                      <p className="text-gray-300">{userProfile.organization_legal_form}</p>
                    )}
                    {userProfile.organization_registration_number && (
                      <p className="text-gray-400">N° {userProfile.organization_registration_number}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border border-gray-700/50 shadow-xl">
            <div className="p-8">
              <h3 className="text-xl font-semibold text-white mb-6">Actions</h3>
              <div className="flex flex-wrap gap-4">
                <button className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium rounded-xl hover:from-green-500 hover:to-emerald-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-green-500/25">
                  Modifier le profil
                </button>
                <button className="group relative inline-flex items-center px-6 py-3 bg-gray-800/50 text-gray-300 font-medium rounded-xl border border-gray-700/50 hover:bg-gray-700/50 hover:border-gray-600/50 hover:text-white transition-all duration-300">
                  Paramètres de confidentialité
                </button>
                <Link 
                  href="/"
                  className="group relative inline-flex items-center px-6 py-3 bg-gray-700/50 text-gray-300 font-medium rounded-xl border border-gray-600/50 hover:bg-gray-600/50 hover:border-gray-500/50 hover:text-white transition-all duration-300"
                >
                  Retour à l&apos;accueil
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      </div>
  );
}
