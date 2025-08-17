'use client';

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function AuthRedirectPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        console.log('Redirection utilisateur connecté vers dashboard');
        router.replace('/dashboard');
      } else {
        console.log('Redirection utilisateur non connecté vers signin');
        router.replace('/signin');
      }
    }
  }, [user, loading, router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Redirection en cours...</p>
        <p className="text-sm text-gray-500 mt-2">
          {loading ? 'Vérification de votre session...' : 
           user ? 'Redirection vers votre dashboard...' : 'Redirection vers la connexion...'}
        </p>
      </div>
    </div>
  );
}
