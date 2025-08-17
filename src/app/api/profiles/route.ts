import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { ProfileCreationData } from '@/lib/validations/profile-creation';

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const profileData: ProfileCreationData & {
      user: { user_id: string; email: string };
    } = await req.json();

    // Créer ou mettre à jour le profil utilisateur
    const { data, error } = await supabase
      .from("user_profiles")
      .upsert({
        user_id: profileData.user.user_id,
        email: profileData.user.email,
        user_type: profileData.profileType.userType,
        account_type: profileData.profileType.accountType,
        first_name: profileData.personalInfo.firstName,
        last_name: profileData.personalInfo.lastName,
        phone: profileData.personalInfo.phone,
        display_name: profileData.personalInfo.displayName,

        // Adresse
        address_line1: profileData.address?.line1 || "",
        address_line2: profileData.address?.line2 || null,
        address_city: profileData.address?.city || "",
        address_region: profileData.address?.region || "",
        address_postal_code: profileData.address?.postalCode || null,
        address_country_code: profileData.address?.countryCode || "CM",

        // Organisation (si applicable)
        organization_name: profileData.organization?.legalName,
        organization_legal_form: null,
        organization_registration_number:
          profileData.organization?.registrationNumber,
        organization_tax_id: profileData.organization?.taxId,

        // Détails spécifiques (stockés en JSON)
        farmer_details: profileData.farmerDetails
          ? JSON.stringify(profileData.farmerDetails)
          : null,
        transporter_details: profileData.transporterDetails
          ? JSON.stringify(profileData.transporterDetails)
          : null,
        client_details: profileData.clientDetails
          ? JSON.stringify(profileData.clientDetails)
          : null,

        // Métadonnées
        terms_accepted: profileData.summary.termsAccepted,
        privacy_accepted: profileData.summary.privacyAccepted,
        marketing_consent: profileData.summary.marketingConsent,

        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error('Erreur lors de la sauvegarde du profil:', error);
      return NextResponse.json({ error: 'Erreur lors de la sauvegarde' }, { status: 500 });
    }

    return NextResponse.json({ 
      message: 'Profil créé avec succès',
      profile: data 
    });

  } catch (error) {
    console.error('Erreur serveur:', error);
    return NextResponse.json({ error: 'Erreur interne du serveur' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Vérifier l'authentification
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    // Récupérer le profil utilisateur
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // Profil non trouvé
        return NextResponse.json({ profile: null });
      }
      console.error('Erreur lors de la récupération du profil:', error);
      return NextResponse.json({ error: 'Erreur lors de la récupération' }, { status: 500 });
    }

    return NextResponse.json({ profile: data });

  } catch (error) {
    console.error('Erreur serveur:', error);
    return NextResponse.json({ error: 'Erreur interne du serveur' }, { status: 500 });
  }
}
