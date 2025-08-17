'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function DebugAuthPage() {
  const [testEmail, setTestEmail] = useState('test@example.com');
  const [testPassword, setTestPassword] = useState('TestPassword123');
  const [results, setResults] = useState<any[]>([]);
  
  const { user, session, signUp, signIn, waitForUser } = useAuth();

  const addResult = (message: string, data?: any) => {
    const timestamp = new Date().toLocaleTimeString();
    setResults(prev => [...prev, { timestamp, message, data }]);
  };

  const testSignupFlow = async () => {
    setResults([]);
    addResult('🚀 Début du test de signup');
    
    try {
      // Étape 1: Signup
      addResult('📝 Tentative de signup...');
      const { error } = await signUp(testEmail, testPassword, {
        first_name: 'Test',
        last_name: 'User'
      });

      if (error) {
        addResult('❌ Erreur signup', error);
        return;
      }

      addResult('✅ Signup réussi');

      // Étape 2: Attendre la session
      addResult('⏳ Attente de la session...');
      const authenticatedUser = await waitForUser(5000);

      if (authenticatedUser) {
        addResult('✅ Session établie', { 
          id: authenticatedUser.id, 
          email: authenticatedUser.email 
        });

        // Étape 3: Test API
        addResult('🔄 Test de l\'API profiles...');
        const testProfile = {
          profileType: { userType: 'FARMER', accountType: 'INDIVIDUAL' },
          personalInfo: {
            firstName: 'Test',
            lastName: 'User',
            email: testEmail,
            password: testPassword,
            confirmPassword: testPassword,
            phone: '123456789',
            displayName: 'Test User'
          },
          address: {
            line1: '123 Test St',
            city: 'Test City',
            region: 'Test Region',
            countryCode: 'CM'
          },
          summary: {
            termsAccepted: true,
            privacyAccepted: true,
            marketingConsent: false
          }
        };

        const response = await fetch('/api/profiles', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(testProfile),
        });

        if (response.ok) {
          const data = await response.json();
          addResult('✅ API profiles réussie', data);
        } else {
          const errorData = await response.json();
          addResult('❌ Erreur API profiles', errorData);
        }
      } else {
        addResult('❌ Session non établie après 5 secondes');
      }

    } catch (error) {
      addResult('💥 Erreur générale', error);
    }
  };

  const clearResults = () => setResults([]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Debug Authentification</h1>

        {/* État actuel */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">État Actuel</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <strong>User:</strong> {user ? `✅ ${user.email}` : '❌ Null'}
            </div>
            <div>
              <strong>Session:</strong> {session ? '✅ Active' : '❌ Null'}
            </div>
          </div>
        </div>

        {/* Test de signup */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">Test de Signup Complet</h2>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email de test</label>
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Mot de passe</label>
              <input
                type="password"
                value={testPassword}
                onChange={(e) => setTestPassword(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>

          <div className="space-x-4">
            <button
              onClick={testSignupFlow}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              🧪 Tester le Flow Complet
            </button>
            <button
              onClick={clearResults}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              🗑️ Effacer
            </button>
          </div>
        </div>

        {/* Résultats */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Résultats ({results.length})</h2>
          
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {results.map((result, index) => (
              <div key={index} className="bg-gray-50 p-3 rounded border-l-4 border-blue-500">
                <div className="flex justify-between items-start">
                  <div className="font-mono text-sm text-gray-600">{result.timestamp}</div>
                </div>
                <div className="font-medium">{result.message}</div>
                {result.data && (
                  <pre className="text-xs bg-gray-100 p-2 rounded mt-2 overflow-x-auto">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                )}
              </div>
            ))}
          </div>

          {results.length === 0 && (
            <p className="text-gray-500 italic">Aucun résultat pour le moment...</p>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-6 space-x-4">
          <a href="/test-auth" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
            Test Auth Page
          </a>
          <a href="/signup" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Page Signup
          </a>
          <a href="/" className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}
