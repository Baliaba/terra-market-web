import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Utiliser le service role key pour les opérations administratives
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  try {
    // Vérifier les variables d'environnement
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ 
        error: 'Variables d\'environnement manquantes' 
      }, { status: 500 });
    }

    console.log('Setting up database...');

    // 1. Vérifier si la table user_profiles existe
    const { data: tables, error: tableError } = await supabaseAdmin
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
      .eq('table_name', 'user_profiles');

    let tableExists = !tableError && tables && tables.length > 0;
    console.log('Table user_profiles exists:', tableExists);

    // 2. Si la table n'existe pas, la créer
    if (!tableExists) {
      console.log('Creating user_profiles table...');
      
      const createTableSQL = `
        CREATE TABLE IF NOT EXISTS public.user_profiles (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          user_id UUID REFERENCES auth.users NOT NULL UNIQUE,
          
          -- Informations de base
          email VARCHAR(255) NOT NULL,
          user_type VARCHAR(20) NOT NULL CHECK (user_type IN ('FARMER', 'TRANSPORTER', 'CLIENT')),
          account_type VARCHAR(20) NOT NULL CHECK (account_type IN ('INDIVIDUAL', 'COMPANY', 'COOPERATIVE')),
          
          -- Informations personnelles
          first_name VARCHAR(100) NOT NULL,
          last_name VARCHAR(100) NOT NULL,
          phone VARCHAR(20),
          display_name VARCHAR(150),
          
          -- Adresse
          address_line1 VARCHAR(255) NOT NULL,
          address_line2 VARCHAR(255),
          address_city VARCHAR(100) NOT NULL,
          address_region VARCHAR(100) NOT NULL,
          address_postal_code VARCHAR(20),
          address_country_code VARCHAR(2) NOT NULL DEFAULT 'CM',
          
          -- Organisation (pour entreprises et coopératives)
          organization_name VARCHAR(255),
          organization_legal_form VARCHAR(50),
          organization_registration_number VARCHAR(100),
          organization_tax_id VARCHAR(100),
          
          -- Détails spécifiques par type d'utilisateur (stockés en JSON)
          farmer_details JSONB,
          transporter_details JSONB,
          client_details JSONB,
          
          -- Consentements et acceptations
          terms_accepted BOOLEAN NOT NULL DEFAULT FALSE,
          privacy_accepted BOOLEAN NOT NULL DEFAULT FALSE,
          marketing_consent BOOLEAN DEFAULT FALSE,
          
          -- Métadonnées
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `;

      const { error: createError } = await supabaseAdmin.rpc('exec_sql', { 
        sql: createTableSQL 
      });

      if (createError) {
        console.error('Error creating table:', createError);
        return NextResponse.json({ 
          error: 'Erreur lors de la création de la table',
          details: createError 
        }, { status: 500 });
      }

      tableExists = true;
    }

    // 3. Configurer RLS
    console.log('Setting up RLS policies...');
    
    const rlsSQL = `
      -- Activer RLS
      ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
      
      -- Politique pour voir son propre profil
      DROP POLICY IF EXISTS "Users can view own profile" ON public.user_profiles;
      CREATE POLICY "Users can view own profile" ON public.user_profiles
        FOR SELECT USING (auth.uid() = user_id);
      
      -- Politique pour créer son propre profil
      DROP POLICY IF EXISTS "Users can create own profile" ON public.user_profiles;
      CREATE POLICY "Users can create own profile" ON public.user_profiles
        FOR INSERT WITH CHECK (auth.uid() = user_id);
      
      -- Politique pour mettre à jour son propre profil
      DROP POLICY IF EXISTS "Users can update own profile" ON public.user_profiles;
      CREATE POLICY "Users can update own profile" ON public.user_profiles
        FOR UPDATE USING (auth.uid() = user_id);
    `;

    const { error: rlsError } = await supabaseAdmin.rpc('exec_sql', { 
      sql: rlsSQL 
    });

    if (rlsError) {
      console.error('Error setting up RLS:', rlsError);
      // Ne pas échouer si RLS échoue, continuer
    }

    // 4. Test de connexion basic
    const { data: testData, error: testError } = await supabaseAdmin
      .from('user_profiles')
      .select('count', { count: 'exact', head: true });

    return NextResponse.json({
      success: true,
      message: 'Base de données configurée avec succès',
      tableExists,
      rlsConfigured: !rlsError,
      testConnection: !testError,
      details: {
        tableError,
        rlsError: rlsError?.message,
        testError: testError?.message,
        testData
      }
    });

  } catch (error) {
    console.error('Setup error:', error);
    return NextResponse.json({ 
      error: 'Erreur lors de la configuration',
      details: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 });
  }
}
