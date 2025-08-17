#!/usr/bin/env node

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

async function testSupabaseKeys() {
  console.log('🔍 Testing Supabase API Keys...\n');

  // Vérifier les variables d'environnement
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  console.log('📋 Environment Variables:');
  console.log(`URL: ${url || '❌ Missing'}`);
  console.log(`Anon Key: ${anonKey ? '✅ Present (' + anonKey.substring(0, 20) + '...)' : '❌ Missing'}`);
  console.log(`Service Key: ${serviceKey ? '✅ Present (' + serviceKey.substring(0, 20) + '...)' : '❌ Missing'}\n`);

  if (!url || !anonKey) {
    console.log('❌ Missing required environment variables. Please check your .env file.');
    return;
  }

  // Test avec la clé anon
  console.log('🧪 Testing Anon Key...');
  try {
    const supabaseAnon = createClient(url, anonKey);
    
    // Test basique - ceci devrait fonctionner même sans tables
    const { data, error } = await supabaseAnon.auth.getSession();
    
    if (error) {
      console.log(`❌ Anon Key Error: ${error.message}`);
    } else {
      console.log('✅ Anon Key is valid');
      console.log(`   Session: ${data.session ? 'Active' : 'None'}`);
    }
  } catch (error) {
    console.log(`❌ Anon Key Exception: ${error.message}`);
  }

  // Test avec la clé service (si disponible)
  if (serviceKey) {
    console.log('\n🧪 Testing Service Role Key...');
    try {
      const supabaseService = createClient(url, serviceKey);
      
      // Test avec une requête qui nécessite des permissions admin
      const { data, error } = await supabaseService.auth.admin.listUsers();
      
      if (error) {
        console.log(`❌ Service Key Error: ${error.message}`);
      } else {
        console.log('✅ Service Key is valid');
        console.log(`   Users found: ${data.users ? data.users.length : 0}`);
      }
    } catch (error) {
      console.log(`❌ Service Key Exception: ${error.message}`);
    }
  }

  console.log('\n🎯 Next Steps:');
  console.log('1. If keys are invalid, get new ones from https://supabase.com/dashboard');
  console.log('2. If keys are valid, check your database setup');
  console.log('3. Run: npm run dev && visit http://localhost:3000/test-auth');
}

testSupabaseKeys().catch(console.error);
