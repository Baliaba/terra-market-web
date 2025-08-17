'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { Mail, Lock, User, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const { signIn, resetPassword, user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Pré-remplir l'email si il vient du processus de signup
  useEffect(() => {
    const emailFromUrl = searchParams.get('email');
    if (emailFromUrl) {
      setEmail(emailFromUrl);
      setMessage('Compte créé avec succès ! Veuillez vous connecter.');
    }
  }, [searchParams]);

  // Surveiller l'état d'authentification pour rediriger automatiquement
  useEffect(() => {
    if (!loading && user) {
      console.log('🔄 Utilisateur détecté dans signin, redirection vers dashboard...');
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    setIsLoading(true);
    setError(null);

    const { error } = await signIn(email, password);

    if (error) {
      setError(
        error.message.includes('Invalid login credentials')
          ? 'Email ou mot de passe incorrect'
          : error.message
      );
      setIsLoading(false);
    } else {
      console.log('✅ Connexion Supabase réussie');
      setMessage('Connexion réussie ! Redirection...');
      
      // APPROCHE ULTRA-SIMPLE: Laisser le middleware gérer complètement la redirection
      // Le middleware détecte automatiquement l'utilisateur connecté et redirige
      console.log('⏳ Laissant le middleware gérer la redirection...');
      
      // Petite attente pour afficher le message de succès
      setTimeout(() => {
        // Force un refresh de la page pour déclencher le middleware
        window.location.reload();
      }, 1000);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!resetEmail) {
      setError('Veuillez entrer votre email');
      return;
    }

    setIsLoading(true);
    setError(null);

    const { error } = await resetPassword(resetEmail);

    if (error) {
      setError(error.message);
    } else {
      setMessage('Un email de réinitialisation a été envoyé !');
      setShowResetPassword(false);
      setResetEmail('');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen py-8 px-4 relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: "url('/hero-farmer.jpg')" }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gray-900/70" />
      
      <div className="max-w-md mx-auto relative z-10">
        {/* En-tête avec navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </Link>
        </div>

        {/* Logo et titre */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-bold text-white mb-2">
              TerraMarket
            </h1>
          </Link>
                  <p className="text-gray-300">
          {showResetPassword ? 'Réinitialiser votre mot de passe' : 'Connectez-vous à votre compte'}
        </p>
        
        {/* Debug info - à retirer en production */}
        <div className="text-xs text-gray-500 mt-2">
          État: {loading ? '⏳ Chargement...' : user ? `✅ Connecté (${user.email || 'user'})` : '❌ Non connecté'}
        </div>
        </div>

        {/* Formulaire */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-xl p-8">
          {!showResetPassword ? (
            <form onSubmit={handleSignIn} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">
                  Adresse email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                      error?.includes('email') ? "border-red-400" : "border-gray-600"
                    )}
                    placeholder="votre@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400",
                      error?.includes('mot de passe') ? "border-red-400" : "border-gray-600"
                    )}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-900/20 border border-red-400 text-red-400 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}

              {message && (
                <div className="bg-emerald-900/20 border border-emerald-400 text-emerald-400 px-4 py-3 rounded-xl text-sm">
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-emerald-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Connexion...' : 'Se connecter'}
              </button>

              <div className="text-center space-y-2">
                <button
                  type="button"
                  onClick={() => setShowResetPassword(true)}
                  className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Mot de passe oublié ?
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-6">
              <div>
                <label htmlFor="resetEmail" className="block text-sm font-medium text-gray-200 mb-2">
                  Adresse email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input
                    id="resetEmail"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-600 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-gray-700 text-white placeholder-gray-400"
                    placeholder="votre@email.com"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-900/20 border border-red-400 text-red-400 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}

              {message && (
                <div className="bg-emerald-900/20 border border-emerald-400 text-emerald-400 px-4 py-3 rounded-xl text-sm">
                  {message}
                </div>
              )}

              <div className="space-y-3">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-emerald-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Envoi...' : 'Envoyer le lien de réinitialisation'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowResetPassword(false);
                    setResetEmail('');
                    setError(null);
                    setMessage(null);
                  }}
                  className="w-full bg-gray-700 text-gray-300 py-3 px-4 rounded-xl font-medium hover:bg-gray-600 transition-colors border border-gray-600"
                >
                  Retour à la connexion
                </button>
              </div>
            </form>
          )}

          {!showResetPassword && (
            <div className="mt-8 pt-6 border-t border-gray-600">
              <div className="text-center">
                <p className="text-sm text-gray-300">
                  Pas encore de compte ?{' '}
                  <Link href="/signup" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                    Créer un compte
                  </Link>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Message de bienvenue */}
        {!showResetPassword && (
          <div className="text-center mt-8">
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
              <div className="flex items-center justify-center mb-3">
                <User className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Bon retour sur TerraMarket !
              </h3>
              <p className="text-gray-400 text-sm">
                Connectez-vous pour accéder à votre espace personnel et continuer votre activité agricole.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
