'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase/client';

export default function TestAuthPage() {
  const [testResults, setTestResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { user, signUp, signIn } = useAuth();

  const testSupabaseConnection = async () => {
    setLoading(true);
    try {
      // Test 1: Variables d'environnement
      const envTest = {
        url: process.env.NEXT_PUBLIC_SUPABASE_URL,
        keyExists: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        keyPreview: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 20) + '...'
      };

      // Test 2: Connexion de base
      const { data: healthCheck, error: healthError } = await supabase
        .from('user_profiles')
        .select('count', { count: 'exact', head: true });

      // Test 3: Test d'authentification
      const { data: authData, error: authError } = await supabase.auth.getSession();

      // Test 4: API Route
      const apiResponse = await fetch('/api/test-supabase');
      const apiData = await apiResponse.json();

      setTestResults({
        environment: envTest,
        databaseConnection: {
          success: !healthError,
          error: healthError?.message,
          data: healthCheck
        },
        authentication: {
          session: authData.session ? 'Active' : 'None',
          user: authData.session?.user || null,
          error: authError?.message
        },
        apiTest: {
          status: apiResponse.status,
          data: apiData
        }
      });
    } catch (error) {
      setTestResults({
        error: error instanceof Error ? error.message : 'Erreur inconnue'
      });
    }
    setLoading(false);
  };

  const testSignup = async () => {
    const testEmail = `test-${Date.now()}@example.com`;
    const testPassword = 'TestPassword123';
    
    const { error } = await signUp(testEmail, testPassword);
    
    if (error) {
      alert(`Erreur signup: ${error.message}`);
    } else {
      alert('Signup réussi!');
    }
  };

  useEffect(() => {
    testSupabaseConnection();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Test Authentification Supabase</h1>

        <div className="grid gap-6">
          {/* État actuel */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">État Utilisateur Actuel</h2>
            {user ? (
              <div className="text-green-600">
                <p>✅ Utilisateur connecté</p>
                <p>Email: {user.email}</p>
                <p>ID: {user.id}</p>
              </div>
            ) : (
              <p className="text-red-600">❌ Aucun utilisateur connecté</p>
            )}
          </div>

          {/* Tests de connexion */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Tests de Connexion</h2>
              <button
                onClick={testSupabaseConnection}
                disabled={loading}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
              >
                {loading ? 'Test en cours...' : 'Relancer les tests'}
              </button>
            </div>

            {testResults && (
              <div className="space-y-4">
                <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
                  {JSON.stringify(testResults, null, 2)}
                </pre>
              </div>
            )}
          </div>

          {/* Test d'inscription */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Test d'inscription</h2>
            <button
              onClick={testSignup}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Tester l'inscription avec un email temporaire
            </button>
          </div>

          {/* Navigation */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Navigation</h2>
            <div className="space-x-4">
              <a href="/signup" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Page Signup
              </a>
              <a href="/signin" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Page Signin
              </a>
              <a href="/dashboard" className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">
                Dashboard
              </a>
              <a href="/" className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
                Accueil
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
