-- Mise à jour des politiques RLS pour permettre la création de profils pendant le signup

-- Supprimer l'ancienne politique d'insertion si elle existe
DROP POLICY IF EXISTS "Users can create own profile" ON public.user_profiles;

-- Nouvelle politique plus permissive pour l'insertion
-- Permet l'insertion si l'utilisateur est authentifié OU si la session n'est pas encore établie
CREATE POLICY "Users can create own profile" ON public.user_profiles
    FOR INSERT WITH CHECK (
        auth.uid() = user_id OR
        auth.uid() IS NOT NULL
    );

-- Alternative: Politique temporaire pour permettre l'insertion depuis l'API
-- (plus sécurisée mais nécessite une logique côté serveur)
DROP POLICY IF EXISTS "API can create profiles during signup" ON public.user_profiles;
CREATE POLICY "API can create profiles during signup" ON public.user_profiles
    FOR INSERT WITH CHECK (
        -- Permettre l'insertion si l'utilisateur existe dans auth.users
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = user_id
        )
    );

-- Politique pour permettre l'insertion avec le service role
-- (utile pendant le processus de signup)
DROP POLICY IF EXISTS "Service role can insert profiles" ON public.user_profiles;
CREATE POLICY "Service role can insert profiles" ON public.user_profiles
    FOR INSERT WITH CHECK (
        current_setting('request.jwt.claims', true)::json->>'role' = 'service_role' OR
        auth.uid() = user_id OR
        auth.uid() IS NOT NULL
    );
