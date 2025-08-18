'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Building, 
  Calendar, 
  ArrowLeft,
  Tractor,
  Truck,
  ShoppingCart,
  Sprout,
  Ruler,
  Package,
  Clock,
  BarChart3,
  FileText,
  MapPin as LocationIcon,
  Edit3,
  Save,
  X,
  Check
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [userProfile, setUserProfile] = useState<Record<string, any> | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<Record<string, any>>({});
  const [isSaving, setIsSaving] = useState(false);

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

  // Parse specialized details JSON
  const parseFarmerDetails = (details: string | null) => {
    if (!details) return null;
    try {
      return JSON.parse(details);
    } catch {
      return null;
    }
  };

  const parseClientDetails = (details: string | null) => {
    if (!details) return null;
    try {
      return JSON.parse(details);
    } catch {
      return null;
    }
  };

  const parseTransporterDetails = (details: string | null) => {
    if (!details) return null;
    try {
      return JSON.parse(details);
    } catch {
      return null;
    }
  };

  // Get specialized details based on user type
  const getSpecializedDetails = () => {
    if (!userProfile) return null;

    switch (userProfile.user_type) {
      case 'FARMER':
        return parseFarmerDetails(userProfile.farmer_details);
      case 'CLIENT':
        return parseClientDetails(userProfile.client_details);
      case 'TRANSPORTER':
        return parseTransporterDetails(userProfile.transporter_details);
      default:
        return null;
    }
  };

  const getVolumeNeedsLabel = (volume: string) => {
    switch (volume) {
      case 'SMALL': return 'Petits volumes (< 100kg)';
      case 'MEDIUM': return 'Volumes moyens (100kg - 1T)';
      case 'LARGE': return 'Gros volumes (> 1T)';
      default: return volume;
    }
  };

  const getDeliveryFrequencyLabel = (frequency: string) => {
    switch (frequency) {
      case 'DAILY': return 'Quotidienne';
      case 'WEEKLY': return 'Hebdomadaire';
      case 'MONTHLY': return 'Mensuelle';
      case 'SEASONAL': return 'Saisonnière';
      default: return frequency;
    }
  };

  // Edit mode functions
  const startEditing = () => {
    setEditedProfile({ ...userProfile });
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setEditedProfile({});
    setIsEditing(false);
  };

  const updateField = (field: string, value: any) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateSpecializedField = (specializedType: string, field: string, value: any) => {
    const currentDetails = getSpecializedDetails() || {};
    const updatedDetails = {
      ...currentDetails,
      [field]: value
    };
    
    setEditedProfile(prev => ({
      ...prev,
      [specializedType]: JSON.stringify(updatedDetails)
    }));
  };

  const saveProfile = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/profiles', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editedProfile),
      });

      if (response.ok) {
        setUserProfile(editedProfile);
        setIsEditing(false);
        setEditedProfile({});
      } else {
        alert('Erreur lors de la sauvegarde');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setIsSaving(false);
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
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-2xl border border-white/10 shadow-2xl mb-8">
            {/* Subtle decorative pattern */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.05)_0%,transparent_50%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.03)_0%,transparent_50%)]" />
            </div>
            
            <div className="relative p-6 md:p-8 lg:p-12">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
                {/* Elegant Avatar - Taille optimisée */}
                <div className="relative group flex-shrink-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-gradient-to-br from-green-400/20 to-emerald-500/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-green-400/20 shadow-xl group-hover:scale-105 transition-transform duration-300">
                    <User className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-green-300" strokeWidth={1.5} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 md:w-6 md:h-6 bg-emerald-400 rounded-xl border-2 border-black/50 flex items-center justify-center">
                    <div className="w-1 h-1 md:w-1.5 md:h-1.5 bg-white rounded-full" />
                  </div>
                </div>
                
                {/* Profile Info */}
                <div className="flex-1 text-center md:text-left min-w-0">
                  {/* Header avec nom et boutons */}
                  <div className="mb-4">
                    {/* Mobile: Stack vertical */}
                    <div className="block md:hidden">
                      <div className="flex items-center justify-center gap-3 mb-3">
                        <h2 className="text-2xl sm:text-3xl font-light text-white truncate">
                          {userProfile?.display_name || `${userProfile?.first_name} ${userProfile?.last_name}` || 'Profil utilisateur'}
                        </h2>
                        {!isEditing ? (
                          <button
                            onClick={startEditing}
                            className="flex-shrink-0 w-9 h-9 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 hover:border-white/30 text-white/70 hover:text-white transition-all duration-300 flex items-center justify-center hover:scale-105"
                            aria-label="Modifier le profil"
                          >
                            <Edit3 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        ) : null}
                      </div>
                      {isEditing && (
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={saveProfile}
                            disabled={isSaving}
                            className="group flex items-center gap-2 px-3 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 rounded-xl border border-emerald-400/30 hover:border-emerald-400/50 text-emerald-300 hover:text-emerald-200 transition-all duration-300 disabled:opacity-50"
                          >
                            {isSaving ? (
                              <div className="w-4 h-4 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <Check className="w-4 h-4" strokeWidth={1.5} />
                            )}
                            <span className="text-sm font-medium">Sauvegarder</span>
                          </button>
                          <button
                            onClick={cancelEditing}
                            className="group flex items-center gap-2 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-xl border border-red-400/30 hover:border-red-400/50 text-red-300 hover:text-red-200 transition-all duration-300"
                          >
                            <X className="w-4 h-4" strokeWidth={1.5} />
                            <span className="text-sm font-medium">Annuler</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Desktop: Horizontal layout */}
                    <div className="hidden md:block">
                      <div className="flex items-center justify-between">
                        <h2 className="text-3xl lg:text-4xl font-light text-white truncate mr-4">
                          {userProfile?.display_name || `${userProfile?.first_name} ${userProfile?.last_name}` || 'Profil utilisateur'}
                        </h2>
                        <div className="flex-shrink-0">
                          {!isEditing ? (
                            <button
                              onClick={startEditing}
                              className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 hover:border-white/30 text-white/70 hover:text-white transition-all duration-300 flex items-center justify-center hover:scale-105"
                              aria-label="Modifier le profil"
                            >
                              <Edit3 className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          ) : (
                            <div className="flex gap-2">
                              <button
                                onClick={saveProfile}
                                disabled={isSaving}
                                className="group flex items-center gap-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 rounded-xl border border-emerald-400/30 hover:border-emerald-400/50 text-emerald-300 hover:text-emerald-200 transition-all duration-300 disabled:opacity-50"
                              >
                                {isSaving ? (
                                  <div className="w-4 h-4 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin" />
                                ) : (
                                  <Check className="w-4 h-4" strokeWidth={1.5} />
                                )}
                                <span className="text-sm font-medium">Sauvegarder</span>
                              </button>
                              <button
                                onClick={cancelEditing}
                                className="group flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-xl border border-red-400/30 hover:border-red-400/50 text-red-300 hover:text-red-200 transition-all duration-300"
                              >
                                <X className="w-4 h-4" strokeWidth={1.5} />
                                <span className="text-sm font-medium">Annuler</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6">
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-green-400/10 text-green-300 border border-green-400/20 backdrop-blur-sm">
                      {getUserTypeLabel(userProfile?.user_type)}
                    </span>
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-400/10 text-blue-300 border border-blue-400/20 backdrop-blur-sm">
                      {getAccountTypeLabel(userProfile?.account_type)}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-center md:justify-start gap-2 text-gray-300">
                    <Calendar className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                    <span className="text-base font-light">
                      Membre depuis {formatDate(user?.created_at || new Date().toISOString())}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Information Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Personal Information Card */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative p-8">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400/20 to-emerald-500/20 rounded-xl flex items-center justify-center mr-4 border border-green-400/20">
                    <User className="w-5 h-5 text-green-300" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-medium text-white/90">Informations personnelles</h3>
                </div>
                
                <div className="space-y-4">
                  {/* Email Field (Non-editable) */}
                  <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 text-gray-400 mr-4 flex-shrink-0" strokeWidth={1.5} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Email</p>
                        <p className="text-white/90 truncate font-light">{userProfile?.email || user?.email}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Phone Field */}
                  <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 text-gray-400 mr-4 flex-shrink-0" strokeWidth={1.5} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Téléphone</p>
                        {isEditing ? (
                          <input
                            type="tel"
                            value={editedProfile?.phone || ''}
                            onChange={(e) => updateField('phone', e.target.value)}
                            className="w-full bg-transparent text-white/90 font-light border-none outline-none focus:ring-0 p-0"
                            placeholder="Numéro de téléphone"
                          />
                        ) : (
                          <p className="text-white/90 font-light">{userProfile?.phone || 'Non renseigné'}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* First Name Field */}
                  <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center">
                      <User className="w-4 h-4 text-gray-400 mr-4 flex-shrink-0" strokeWidth={1.5} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Prénom</p>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editedProfile?.first_name || ''}
                            onChange={(e) => updateField('first_name', e.target.value)}
                            className="w-full bg-transparent text-white/90 font-light border-none outline-none focus:ring-0 p-0"
                            placeholder="Prénom"
                          />
                        ) : (
                          <p className="text-white/90 font-light">{userProfile?.first_name || 'Non renseigné'}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Last Name Field */}
                  <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center">
                      <User className="w-4 h-4 text-gray-400 mr-4 flex-shrink-0" strokeWidth={1.5} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Nom</p>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editedProfile?.last_name || ''}
                            onChange={(e) => updateField('last_name', e.target.value)}
                            className="w-full bg-transparent text-white/90 font-light border-none outline-none focus:ring-0 p-0"
                            placeholder="Nom de famille"
                          />
                        ) : (
                          <p className="text-white/90 font-light">{userProfile?.last_name || 'Non renseigné'}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Address Card */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative p-8">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400/20 to-cyan-500/20 rounded-xl flex items-center justify-center mr-4 border border-blue-400/20">
                    <MapPin className="w-5 h-5 text-blue-300" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-medium text-white/90">Adresse</h3>
                </div>
                
                <div className="space-y-4">
                  {/* Address Line 1 */}
                  <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-gray-400 mr-4 flex-shrink-0" strokeWidth={1.5} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Adresse</p>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editedProfile?.address_line1 || ''}
                            onChange={(e) => updateField('address_line1', e.target.value)}
                            className="w-full bg-transparent text-white/90 font-light border-none outline-none focus:ring-0 p-0"
                            placeholder="Numéro et nom de rue"
                          />
                        ) : (
                          <p className="text-white/90 font-light">{userProfile?.address_line1 || 'Non renseigné'}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Address Line 2 */}
                  <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center">
                      <Building className="w-4 h-4 text-gray-400 mr-4 flex-shrink-0" strokeWidth={1.5} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Complément d&apos;adresse</p>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editedProfile?.address_line2 || ''}
                            onChange={(e) => updateField('address_line2', e.target.value)}
                            className="w-full bg-transparent text-white/90 font-light border-none outline-none focus:ring-0 p-0"
                            placeholder="Appartement, étage, etc."
                          />
                        ) : (
                          <p className="text-white/90 font-light">{userProfile?.address_line2 || 'Non renseigné'}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* City and Postal Code */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                      <div className="flex items-center">
                        <LocationIcon className="w-4 h-4 text-gray-400 mr-4 flex-shrink-0" strokeWidth={1.5} />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Ville</p>
                          {isEditing ? (
                            <input
                              type="text"
                              value={editedProfile?.address_city || ''}
                              onChange={(e) => updateField('address_city', e.target.value)}
                              className="w-full bg-transparent text-white/90 font-light border-none outline-none focus:ring-0 p-0"
                              placeholder="Ville"
                            />
                          ) : (
                            <p className="text-white/90 font-light">{userProfile?.address_city || 'Non renseigné'}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 text-gray-400 mr-4 flex-shrink-0" strokeWidth={1.5} />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Code postal</p>
                          {isEditing ? (
                            <input
                              type="text"
                              value={editedProfile?.address_postal_code || ''}
                              onChange={(e) => updateField('address_postal_code', e.target.value)}
                              className="w-full bg-transparent text-white/90 font-light border-none outline-none focus:ring-0 p-0"
                              placeholder="Code postal"
                            />
                          ) : (
                            <p className="text-white/90 font-light">{userProfile?.address_postal_code || 'Non renseigné'}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Region */}
                  <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-gray-400 mr-4 flex-shrink-0" strokeWidth={1.5} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Région</p>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editedProfile?.address_region || ''}
                            onChange={(e) => updateField('address_region', e.target.value)}
                            className="w-full bg-transparent text-white/90 font-light border-none outline-none focus:ring-0 p-0"
                            placeholder="Région"
                          />
                        ) : (
                          <p className="text-white/90 font-light">{userProfile?.address_region || 'Non renseigné'}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Specialized Information Based on User Type */}
          {(() => {
            const specializedDetails = getSpecializedDetails();
            
            if (userProfile?.user_type === 'FARMER' && specializedDetails) {
              return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* Farm Information */}
                  <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative p-8">
                      <div className="flex items-center mb-8">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-400/20 to-emerald-500/20 rounded-xl flex items-center justify-center mr-4 border border-emerald-400/20">
                          <Tractor className="w-5 h-5 text-emerald-300" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-medium text-white/90">Exploitation agricole</h3>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                          <div className="flex items-center">
                            <Sprout className="w-4 h-4 text-emerald-300 mr-4 flex-shrink-0" strokeWidth={1.5} />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Nom de l&apos;exploitation</p>
                              <p className="text-white/90 font-light">{specializedDetails.farmName || 'Non spécifié'}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                          <div className="flex items-center">
                            <Ruler className="w-4 h-4 text-emerald-300 mr-4 flex-shrink-0" strokeWidth={1.5} />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Superficie</p>
                              <p className="text-white/90 font-light">{specializedDetails.farmSizeHectares ? `${specializedDetails.farmSizeHectares} hectares` : 'Non spécifié'}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                          <div className="flex items-start">
                            <Package className="w-4 h-4 text-emerald-300 mr-4 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Produits principaux</p>
                              <div className="flex flex-wrap gap-2">
                                {specializedDetails.mainProducts?.map((product: string, index: number) => (
                                  <span key={index} className="px-3 py-1 bg-emerald-400/20 text-emerald-300 rounded-full text-sm border border-emerald-400/30">
                                    {product === 'other' ? 'Autres' : product}
                                  </span>
                                )) || <span className="text-gray-400">Aucun produit spécifié</span>}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {specializedDetails.bio && (
                          <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                            <div className="flex items-start">
                              <FileText className="w-4 h-4 text-emerald-300 mr-4 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Description</p>
                                <p className="text-white/90 font-light leading-relaxed">{specializedDetails.bio}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Farm Statistics (placeholder for future data) */}
                  <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="relative p-8">
                      <div className="flex items-center mb-6">
                        <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center mr-4">
                          <BarChart3 className="w-6 h-6 text-yellow-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-white">Statistiques</h3>
                      </div>
                      
                      <div className="space-y-6 text-center">
                        <div className="p-6 bg-gray-800/30 rounded-xl border border-gray-700/30 border-dashed">
                          <p className="text-gray-500 italic">Données statistiques à venir</p>
                          <p className="text-gray-600 text-sm mt-2">Ventes, commandes, revenus...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            
            if (userProfile?.user_type === 'CLIENT' && specializedDetails) {
              return (
                <div className="mb-8">
                  <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative p-8">
                      <div className="flex items-center mb-8">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-xl flex items-center justify-center mr-4 border border-cyan-400/20">
                          <ShoppingCart className="w-5 h-5 text-cyan-300" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-medium text-white/90">Préférences d&apos;achat</h3>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                          <div className="flex items-center">
                            <Building className="w-4 h-4 text-cyan-300 mr-4 flex-shrink-0" strokeWidth={1.5} />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Type d&apos;activité</p>
                              <p className="text-white/90 font-light">{specializedDetails.businessType || 'Non spécifié'}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                          <div className="flex items-center">
                            <Package className="w-4 h-4 text-cyan-300 mr-4 flex-shrink-0" strokeWidth={1.5} />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Besoins en volume</p>
                              <p className="text-white/90 font-light">{getVolumeNeedsLabel(specializedDetails.volumeNeeds)}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 text-cyan-300 mr-4 flex-shrink-0" strokeWidth={1.5} />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Fréquence de livraison</p>
                              <p className="text-white/90 font-light">{getDeliveryFrequencyLabel(specializedDetails.deliveryFrequency)}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            
            if (userProfile?.user_type === 'TRANSPORTER' && specializedDetails) {
              return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* Vehicle Information */}
                  <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative p-8">
                      <div className="flex items-center mb-8">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400/20 to-red-500/20 rounded-xl flex items-center justify-center mr-4 border border-orange-400/20">
                          <Truck className="w-5 h-5 text-orange-300" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-medium text-white/90">Informations transport</h3>
                      </div>
                      
                      <div className="space-y-6 text-center">
                        <div className="p-6 bg-white/[0.01] rounded-xl border border-white/10 border-dashed">
                          <p className="text-gray-400 italic">Informations de transport à configurer</p>
                          <p className="text-gray-500 text-sm mt-2">Véhicules, capacités, zones de livraison...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Service Areas */}
                  <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative p-8">
                      <div className="flex items-center mb-8">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-400/20 to-purple-500/20 rounded-xl flex items-center justify-center mr-4 border border-indigo-400/20">
                          <LocationIcon className="w-5 h-5 text-indigo-300" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-medium text-white/90">Zones de service</h3>
                      </div>
                      
                      <div className="space-y-6 text-center">
                        <div className="p-6 bg-white/[0.01] rounded-xl border border-white/10 border-dashed">
                          <p className="text-gray-400 italic">Zones de livraison à définir</p>
                          <p className="text-gray-500 text-sm mt-2">Régions, villes, rayons d&apos;action...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            
            return null;
          })()}

          {/* Organization Card (if applicable) */}
          {userProfile?.organization_name && (
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500 mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative p-8">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400/20 to-pink-500/20 rounded-xl flex items-center justify-center mr-4 border border-purple-400/20">
                    <Building className="w-5 h-5 text-purple-300" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-medium text-white/90">Organisation</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center">
                      <Building className="w-4 h-4 text-purple-300 mr-4 flex-shrink-0" strokeWidth={1.5} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Nom de l&apos;organisation</p>
                        <p className="text-white/90 font-light">{userProfile.organization_name}</p>
                      </div>
                    </div>
                  </div>
                  
                  {userProfile.organization_legal_form && (
                    <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 text-purple-300 mr-4 flex-shrink-0" strokeWidth={1.5} />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Forme légale</p>
                          <p className="text-white/90 font-light">{userProfile.organization_legal_form}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {userProfile.organization_registration_number && (
                    <div className="group p-5 bg-white/[0.02] rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 text-purple-300 mr-4 flex-shrink-0" strokeWidth={1.5} />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Numéro d&apos;enregistrement</p>
                          <p className="text-white/90 font-light">N° {userProfile.organization_registration_number}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}


        </div>
      </main>
      
      <Footer />
      </div>
  );
}
