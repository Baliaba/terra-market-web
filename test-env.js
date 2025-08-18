require('dotenv').config();

console.log('=== Test des variables d\'environnement ===');
console.log('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Définie' : '❌ Manquante');
console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);

console.log('\nNEXT_PUBLIC_SUPABASE_ANON_KEY:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Définie' : '❌ Manquante');
console.log('Longueur:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length || 0);
console.log('Début:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 50) + '...');

console.log('\nSUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ Définie' : '❌ Manquante');
console.log('Longueur:', process.env.SUPABASE_SERVICE_ROLE_KEY?.length || 0);

// Test de connexion Supabase
const { createClient } = require('@supabase/supabase-js');

if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  console.log('\n=== Test de connexion Supabase ===');
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
    
    console.log('✅ Client Supabase créé avec succès');
    
    // Test simple
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.log('❌ Erreur lors du test de session:', error.message);
      } else {
        console.log('✅ Test de session réussi');
      }
    }).catch(err => {
      console.log('💥 Erreur critique:', err.message);
    });
    
  } catch (error) {
    console.log('❌ Erreur lors de la création du client:', error.message);
  }
} else {
  console.log('❌ Variables d\'environnement manquantes, impossible de tester Supabase');
}
