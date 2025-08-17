import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  try {
    console.log('Testing Supabase connection...');
    
    // Variables d'environnement
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    console.log('Supabase URL:', supabaseUrl);
    console.log('Anon Key (first 20 chars):', supabaseAnonKey?.substring(0, 20) + '...');
    
    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ 
        error: 'Variables d\'environnement manquantes',
        url: !!supabaseUrl,
        key: !!supabaseAnonKey 
      }, { status: 500 });
    }

    const supabase = await createClient();
    
    // Test de base - vérification de la connexion
    const { data: testData, error: testError } = await supabase
      .from('user_profiles')
      .select('count', { count: 'exact', head: true });
    
    if (testError) {
      console.error('Supabase error:', testError);
      return NextResponse.json({ 
        error: 'Erreur Supabase',
        details: testError.message,
        code: testError.code,
        hint: testError.hint
      }, { status: 400 });
    }

    // Test d'authentification
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    return NextResponse.json({ 
      message: 'Connexion Supabase réussie',
      tableExists: !testError,
      userCount: testData,
      authenticated: !!user,
      user: user ? { id: user.id, email: user.email } : null,
      authError: authError?.message || null
    });

  } catch (error) {
    console.error('Erreur générale:', error);
    return NextResponse.json({ 
      error: 'Erreur interne',
      details: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 });
  }
}
