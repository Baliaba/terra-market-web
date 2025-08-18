'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ProfileCreation } from '@/components/profile/ProfileCreation';
import type { ProfileCreationData } from '@/lib/validations/profile-creation';

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signUp } = useAuth();
  
  // Récupérer le rôle depuis l'URL
  const roleFromUrl = searchParams.get('role');
  const preselectedRole = roleFromUrl && ['FARMER', 'TRANSPORTER', 'CLIENT'].includes(roleFromUrl) 
    ? roleFromUrl as 'FARMER' | 'TRANSPORTER' | 'CLIENT'
    : undefined;

  const handleProfileSuccess = async (profileData: ProfileCreationData) => {
    console.log('Profil créé avec succès:', profileData);
    
    try {
      // Créer le compte utilisateur avec l'email et le mot de passe du profil
      const { error, data } = await signUp(
        profileData.personalInfo.email, 
        profileData.personalInfo.password || '', // Nous devons ajouter le champ password
        {
          first_name: profileData.personalInfo.firstName,
          last_name: profileData.personalInfo.lastName,
          user_type: profileData.profileType.userType,
          account_type: profileData.profileType.accountType
        }
      );

        if (error) {
          console.error('Erreur lors de la création du compte:', error);
          alert(`Erreur lors de la création du compte: ${error.message}`);
          return;
        }
      
      if ( !data?.session ) {
        console.log('Session non établie après signup, redirection vers connexion...');
            // Sauvegarder le profil complet via l'API
      const response = await fetch('/api/profiles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...profileData,
          user: {
            user_id: data?.user?.id,
            email: profileData.personalInfo.email
          }
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de la sauvegarde du profil');
      }
      alert('Compte créé ! Veuillez confirmer votre email.');
        router.push(`/signin?email=${encodeURIComponent(profileData.personalInfo.email)}`);
        return;
      }

      // Redirection vers l'accueil
      router.push('/');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du profil:', error);
      alert('Erreur lors de la sauvegarde. Veuillez réessayer.');
    }
  };

  const handleCancel = () => {
    router.push('/');
  };

  return (
    <ProfileCreation
      preselectedRole={preselectedRole}
      onSuccess={handleProfileSuccess}
      onCancel={handleCancel}
    />
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <SignupContent />
    </Suspense>
  );
}
