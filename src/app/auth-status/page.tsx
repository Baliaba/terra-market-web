'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';

export default function AuthStatusPage() {
  const { user, session, loading } = useAuth();
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev.slice(-20), `${timestamp}: ${message}`]);
  };

  useEffect(() => {
    addLog(`État d'authentification - User: ${user ? `✅ ${user.email}` : '❌ null'}, Session: ${session ? '✅ active' : '❌ inactive'}, Loading: ${loading}`);
  }, [user, session, loading]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">État d&apos;Authentification</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* État actuel */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">État Actuel</h2>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Loading:</span>
                <span className={`px-2 py-1 rounded text-sm ${loading ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                  {loading ? '⏳ Oui' : '✅ Non'}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">User:</span>
                <span className={`px-2 py-1 rounded text-sm ${user ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {user ? `✅ ${user.email}` : '❌ Non connecté'}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Session:</span>
                <span className={`px-2 py-1 rounded text-sm ${session ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {session ? '✅ Active' : '❌ Inactive'}
                </span>
              </div>
              
              {user && (
                <div className="p-3 bg-gray-50 rounded">
                  <span className="font-medium">ID:</span>
                  <p className="text-sm text-gray-600 mt-1 break-all">{user.id}</p>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Actions</h2>
            
            <div className="space-y-3">
              <a 
                href="/signin" 
                className="block w-full bg-blue-500 text-white text-center py-2 px-4 rounded hover:bg-blue-600"
              >
                🔐 Page de Connexion
              </a>
              
              <a 
                href="/signup" 
                className="block w-full bg-green-500 text-white text-center py-2 px-4 rounded hover:bg-green-600"
              >
                📝 Page d&apos;Inscription
              </a>
              
              <a 
                href="/dashboard" 
                className="block w-full bg-purple-500 text-white text-center py-2 px-4 rounded hover:bg-purple-600"
              >
                🏠 Dashboard
              </a>
              
              <a 
                href="/debug-signin" 
                className="block w-full bg-orange-500 text-white text-center py-2 px-4 rounded hover:bg-orange-600"
              >
                🧪 Debug Signin
              </a>
              
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-gray-500 text-white py-2 px-4 rounded hover:bg-gray-600"
              >
                🔄 Recharger la Page
              </button>
            </div>
          </div>
        </div>

        {/* Logs */}
        <div className="mt-6 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Logs de Changements d&apos;État</h2>
          
          <div className="bg-black text-green-400 p-4 rounded font-mono text-sm h-64 overflow-y-auto">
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
      </div>
    </div>
  );
}
