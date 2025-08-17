'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function SigninSimplePage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      setMessage('❌ Veuillez remplir tous les champs');
      return;
    }

    console.log('🚀 Début connexion simple');
    setIsLoading(true);
    setMessage('⏳ Connexion en cours...');

    try {
      // Connexion directe avec Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('❌ Erreur connexion:', error);
        setMessage(`❌ Erreur: ${error.message}`);
        setIsLoading(false);
        return;
      }

      console.log('✅ Connexion réussie:', data.user.email);
      setMessage('✅ Connexion réussie ! Redirection...');

      // Redirection simple après 1 seconde
      setTimeout(() => {
        console.log('🏠 Redirection vers dashboard...');
        window.location.href = '/dashboard';
      }, 1000);

    } catch (error) {
      console.error('💥 Erreur critique:', error);
      setMessage(`💥 Erreur critique: ${error}`);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Connexion Simple
          </h1>
          <p className="text-gray-600">
            Test de connexion basique sans complexité
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="votre@email.com"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {isLoading ? '⏳ Connexion...' : '🔐 Se Connecter'}
          </button>
        </form>

        {message && (
          <div className="mt-4 p-3 bg-gray-50 border rounded-md">
            <p className="text-sm">{message}</p>
          </div>
        )}

        <div className="mt-6 text-center text-sm text-gray-500">
          <a href="/signin" className="text-blue-600 hover:underline">
            ← Retour à la page de connexion normale
          </a>
        </div>

        <div className="mt-4 text-center text-sm text-gray-500">
          <a href="/test-simple-auth" className="text-purple-600 hover:underline">
            🧪 Page de test avancée
          </a>
        </div>
      </div>
    </div>
  );
}
