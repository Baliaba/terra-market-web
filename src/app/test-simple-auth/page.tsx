'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export default function TestSimpleAuthPage() {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('TestPassword123');
  const [logs, setLogs] = useState<string[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [currentSession, setCurrentSession] = useState<any>(null);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = `${timestamp}: ${message}`;
    setLogs(prev => [...prev, logMessage]);
    console.log(`[TEST-AUTH] ${logMessage}`);
  };

  useEffect(() => {
    addLog('🚀 Composant monté, vérification session initiale...');
    
    // Vérifier la session actuelle
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        addLog(`✅ Session existante trouvée: ${session.user.email}`);
        setCurrentUser(session.user);
        setCurrentSession(session);
      } else {
        addLog('❌ Aucune session existante');
      }
    });

    // Écouter les changements d'auth
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      addLog(`🔄 Auth state change: ${event}`);
      if (session) {
        addLog(`👤 Nouvelle session: ${session.user.email}`);
        setCurrentUser(session.user);
        setCurrentSession(session);
      } else {
        addLog('🚪 Session supprimée');
        setCurrentUser(null);
        setCurrentSession(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const testDirectSupabaseSignIn = async () => {
    addLog('🧪 TEST: Connexion directe Supabase...');
    setLogs([]);
    
    try {
      addLog(`📧 Email: ${email}`);
      addLog('🔐 Tentative de connexion...');
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) {
        addLog(`❌ Erreur Supabase: ${error.message}`);
        return;
      }
      
      addLog('✅ Connexion Supabase réussie !');
      addLog(`👤 User ID: ${data.user.id}`);
      addLog(`📧 User Email: ${data.user.email}`);
      addLog(`🔑 Session: ${data.session ? 'Active' : 'Inactive'}`);
      
      // Attendre un peu pour voir si la session persiste
      setTimeout(async () => {
        addLog('⏰ Vérification après 2 secondes...');
        const { data: sessionCheck } = await supabase.auth.getSession();
        if (sessionCheck.session) {
          addLog('✅ Session encore active !');
        } else {
          addLog('❌ Session perdue !');
        }
      }, 2000);
      
    } catch (err) {
      addLog(`💥 Erreur critique: ${err}`);
    }
  };

  const testSignOut = async () => {
    addLog('🚪 TEST: Déconnexion...');
    const { error } = await supabase.auth.signOut();
    if (error) {
      addLog(`❌ Erreur déconnexion: ${error.message}`);
    } else {
      addLog('✅ Déconnexion réussie');
    }
  };

  const checkCurrentState = async () => {
    addLog('🔍 Vérification état actuel...');
    
    // Session
    const { data: { session } } = await supabase.auth.getSession();
    addLog(`🔑 Session: ${session ? `Active (${session.user.email})` : 'Inactive'}`);
    
    // User
    const { data: { user } } = await supabase.auth.getUser();
    addLog(`👤 User: ${user ? `Active (${user.email})` : 'Null'}`);
    
    // Test API
    try {
      const response = await fetch('/api/profiles');
      addLog(`📡 API /api/profiles: ${response.status} ${response.statusText}`);
      if (response.ok) {
        const data = await response.json();
        addLog(`📋 Profile data: ${JSON.stringify(data.profile?.user_type || 'no profile')}`);
      }
    } catch (apiError) {
      addLog(`❌ Erreur API: ${apiError}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">🧪 Test Authentification Simple</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* État actuel */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">État Actuel</h2>
            
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded">
                <strong>User:</strong>
                <div className="text-sm mt-1">
                  {currentUser ? (
                    <div className="text-green-600">
                      ✅ {currentUser.email} ({currentUser.id.slice(0, 8)}...)
                    </div>
                  ) : (
                    <div className="text-red-600">❌ Non connecté</div>
                  )}
                </div>
              </div>
              
              <div className="p-3 bg-gray-50 rounded">
                <strong>Session:</strong>
                <div className="text-sm mt-1">
                  {currentSession ? (
                    <div className="text-green-600">✅ Active</div>
                  ) : (
                    <div className="text-red-600">❌ Inactive</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire de test */}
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
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>
              
              <button
                onClick={testDirectSupabaseSignIn}
                className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
              >
                🧪 Test Connexion Directe
              </button>
              
              <button
                onClick={checkCurrentState}
                className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"
              >
                🔍 Vérifier l'État
              </button>
              
              <button
                onClick={testSignOut}
                className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
              >
                🚪 Se Déconnecter
              </button>
            </div>
          </div>
        </div>

        {/* Logs */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Logs en Temps Réel</h2>
            <button
              onClick={() => setLogs([])}
              className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600"
            >
              🗑️ Vider
            </button>
          </div>
          
          <div className="bg-black text-green-400 p-4 rounded font-mono text-sm h-96 overflow-y-auto">
            {logs.length === 0 ? (
              <div className="text-gray-500">Aucun log...</div>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="mb-1">
                  {log}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex space-x-4">
          <a href="/signin" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Page Signin Normale
          </a>
          <a href="/auth-status" className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">
            Page État Auth
          </a>
          <a href="/dashboard" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
            Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
