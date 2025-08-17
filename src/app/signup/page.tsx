'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { ProfileCreation } from '@/components/profile/ProfileCreation';
import type { ProfileCreationData } from '@/lib/validations/profile-creation';

export default function SignupPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Récupérer le rôle depuis l'URL
  const roleFromUrl = searchParams.get('role');
  const preselectedRole = roleFromUrl && ['FARMER', 'TRANSPORTER', 'CLIENT'].includes(roleFromUrl) 
    ? roleFromUrl as 'FARMER' | 'TRANSPORTER' | 'CLIENT'
    : undefined;

  const handleSuccess = (data: ProfileCreationData) => {
    console.log('Profil créé avec succès:', data);
    
    // Dans un vrai projet, vous pourriez :
    // 1. Envoyer les données à votre API
    // 2. Stocker les informations utilisateur
    // 3. Rediriger vers le tableau de bord
    
    // Pour la démo, on redirige vers la page d'accueil
    router.push('/?profile-created=true');
  };

  const handleCancel = () => {
    // Rediriger vers la page d'accueil ou de connexion
    router.push('/');
  };

  return (
    <ProfileCreation
      preselectedRole={preselectedRole}
      onSuccess={handleSuccess}
      onCancel={handleCancel}
    />
  );
}
