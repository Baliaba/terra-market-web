'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function DebugSigninPage() {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('TestPassword123');
  const [logs, setLogs] = useState<string[]>([]);
  const { user, session, signIn, waitForUser } = useAuth();
  const router = useRouter();

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `${timestamp}: ${message}`]);
    console.log(`[DEBUG] ${timestamp}: ${message}`);
  };

  const testSignin = async () => {
    setLogs([]);
    addLog('🚀 Début du test de connexion');
    addLog(`📧 Email: ${email}`);
    
    try {
      addLog('🔐 Tentative de connexion...');
      const { error } = await signIn(email, password);
      
      if (error) {
        addLog(`❌ Erreur de connexion: ${error.message}`);
        return;
      }
      
      addLog('✅ Connexion réussie côté Supabase');
      addLog('⏳ Attente de la session...');
      
      const authenticatedUser = await waitForUser(5000);
      
      if (authenticatedUser) {
        addLog(`✅ Session établie pour: ${authenticatedUser.email}`);
        addLog('📊 Récupération du profil...');
        
        try {
          const profileResponse = await fetch('/api/profiles');
          addLog(`📡 Réponse profil: ${profileResponse.status}`);
          
          if (profileResponse.ok) {
            const profileData = await profileResponse.json();
            addLog(`📋 Profil récupéré: ${JSON.stringify(profileData.profile?.user_type || 'pas de type')}`);
          } else {
            const errorData = await profileResponse.json();
            addLog(`❌ Erreur profil: ${JSON.stringify(errorData)}`);
          }
          
          addLog('🏠 Tentative de redirection vers dashboard...');
          router.push('/dashboard');
          addLog('✅ Router.push appelé');
          
        } catch (profileError) {
          addLog(`❌ Erreur lors de la récupération du profil: ${profileError}`);
        }
      } else {
        addLog('❌ Session non établie après 5 secondes');
      }
      
    } catch (error) {
      addLog(`💥 Erreur générale: ${error}`);
    }
  };

  const checkCurrentState = async () => {
    setLogs([]);
    addLog('🔍 Vérification de l\'état actuel');
    addLog(`👤 User: ${user ? `${user.email} (${user.id})` : 'null'}`);
    addLog(`🔑 Session: ${session ? 'Active' : 'null'}`);
    
    if (user) {
      try {
        const profileResponse = await fetch('/api/profiles');
        addLog(`📡 Test API profil: ${profileResponse.status}`);
        if (profileResponse.ok) {
          const profileData = await profileResponse.json();
          addLog(`📋 Profil: ${JSON.stringify(profileData.profile?.user_type || 'pas de profil')}`);
        }
      } catch (error) {
        addLog(`❌ Erreur API: ${error}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Debug Page Connexion</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* État actuel */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">État Actuel</h2>
            <div className="space-y-2 text-sm">
              <div>
                <strong>User:</strong> {user ? `✅ ${user.email}` : '❌ Non connecté'}
              </div>
              <div>
                <strong>Session:</strong> {session ? '✅ Active' : '❌ Inactive'}
              </div>
              <div>
                <strong>User ID:</strong> {user?.id || 'N/A'}
              </div>
              <div>
                <strong>Métadonnées:</strong> {JSON.stringify(user?.user_metadata || {})}
              </div>
            </div>
            
            <button
              onClick={checkCurrentState}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              🔄 Rafraîchir l'état
            </button>
          </div>

          {/* Test de connexion */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Test de Connexion</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Mot de passe</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>
              
              <button
                onClick={testSignin}
                className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                🧪 Tester la Connexion
              </button>
            </div>
          </div>
        </div>

        {/* Logs */}
        <div className="mt-6 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Logs de Debug</h2>
          
          <div className="bg-black text-green-400 p-4 rounded font-mono text-sm h-96 overflow-y-auto">
            {logs.length === 0 ? (
              <div className="text-gray-500">Aucun log pour le moment...</div>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="mb-1">
                  {log}
                </div>
              ))
            )}
          </div>
          
          <button
            onClick={() => setLogs([])}
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            🗑️ Effacer les logs
          </button>
        </div>

        {/* Navigation */}
        <div className="mt-6 space-x-4">
          <a href="/signin" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Page Signin
          </a>
          <a href="/dashboard" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
            Dashboard
          </a>
          <a href="/" className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}
