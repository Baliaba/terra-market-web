'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { ProfileInfo } from '@/components/dashboard/ProfileInfo';
import { FarmerDashboard } from '@/components/dashboard/FarmerDashboard';
import { TransporterDashboard } from '@/components/dashboard/TransporterDashboard';
import { ClientDashboard } from '@/components/dashboard/ClientDashboard';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [userProfile, setUserProfile] = useState<any>(null);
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
  }, [user]);

  const fetchUserProfile = async () => {
    try {
      const response = await fetch('/api/profiles');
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

  if (loading || profileLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const getUserType = () => {
    return userProfile?.user_type || user?.user_metadata?.user_type || 'CLIENT';
  };

  const renderDashboardContent = () => {
    const userType = getUserType();
    
    switch (userType) {
      case 'FARMER':
        return <FarmerDashboard userProfile={userProfile} />;
      case 'TRANSPORTER':
        return <TransporterDashboard userProfile={userProfile} />;
      case 'CLIENT':
        return <ClientDashboard userProfile={userProfile} />;
      default:
        return <ClientDashboard userProfile={userProfile} />;
    }
  };

  return (
    <DashboardLayout title="Tableau de bord" userProfile={userProfile}>
      <div className="space-y-6">
        {/* Profile Info */}
        <ProfileInfo userProfile={userProfile} user={user} />
        
        {/* Dashboard spécifique selon le type d'utilisateur */}
        {renderDashboardContent()}
      </div>
    </DashboardLayout>
  );
}
