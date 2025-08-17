# Guide de Résolution des Problèmes Supabase

## Problème: Erreur 401 avec le client Supabase

### Causes Possibles

1. **Variables d'environnement incorrectes ou manquantes**
2. **Clés API invalides ou expirées**
3. **Configuration RLS (Row Level Security) incorrecte**
4. **Table user_profiles manquante**
5. **Politiques de sécurité mal configurées**

### Solutions par Étapes

#### 1. Vérifier les Variables d'Environnement

Assurez-vous que votre fichier `.env` contient :

```env
NEXT_PUBLIC_SUPABASE_URL=https://olwshoehivuzvtrkzruj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9sd3Nob2VoaXZ1enZ0cmt6cnVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzY1NTc4NzQsImV4cCI6MjA1MjEzMzg3NH0.8h0XVUNJgLnuGZZ3Ei7YP-2-kJIDPKNjRCVClzd6XGI
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9sd3Nob2VoaXZ1enZ0cmt6cnVqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczNjU1Nzg3NCwiZXhwIjoyMDUyMTMzODc0fQ.RfS8yIRMGHVmJIVIY2BIgEY8V4KYR9c7fKrjFCbzMxQ
JWT_SECRET=your-jwt-secret-key-change-this-in-production
```

**Redémarrez le serveur après avoir modifié `.env` !**

#### 2. Tester la Connexion

Visitez: http://localhost:3000/test-auth

Cette page vous donnera un diagnostic complet de l'état de Supabase.

#### 3. Tester l'API

Visitez: http://localhost:3000/api/test-supabase

Ceci testera la connexion côté serveur.

#### 4. Configurer la Base de Données

Si la table `user_profiles` n'existe pas, exécutez :

```bash
POST http://localhost:3000/api/setup-database
```

Ou visitez le dashboard Supabase et exécutez le SQL du fichier `supabase-schema.sql`.

#### 5. Vérifier les Politiques RLS dans Supabase

Dans votre dashboard Supabase :

1. Allez dans **Database** > **Tables** > **user_profiles**
2. Cliquez sur **RLS disabled** pour l'activer
3. Ajoutez ces politiques :

```sql
-- Voir son propre profil
CREATE POLICY "Users can view own profile" ON public.user_profiles
  FOR SELECT USING (auth.uid() = user_id);

-- Créer son propre profil  
CREATE POLICY "Users can create own profile" ON public.user_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Mettre à jour son propre profil
CREATE POLICY "Users can update own profile" ON public.user_profiles
  FOR UPDATE USING (auth.uid() = user_id);
```

### Commandes de Diagnostic

```bash
# Vérifier les variables d'environnement
echo $NEXT_PUBLIC_SUPABASE_URL
echo $NEXT_PUBLIC_SUPABASE_ANON_KEY

# Redémarrer le serveur
npm run dev

# Tester la connexion
curl http://localhost:3000/api/test-supabase
```

### Codes d'Erreur Courants

- **401 Unauthorized**: Clés API invalides ou RLS mal configuré
- **403 Forbidden**: Politiques RLS trop restrictives
- **404 Not Found**: Table ou endpoint manquant
- **500 Internal Server Error**: Erreur de configuration ou base de données

### Si le Problème Persiste

1. Vérifiez les logs dans le dashboard Supabase (Logs & API)
2. Vérifiez la console de votre navigateur pour les erreurs côté client
3. Vérifiez les logs du serveur Next.js dans votre terminal
4. Assurez-vous que votre projet Supabase est actif et non suspendu

### Liens Utiles

- Dashboard Supabase: https://supabase.com/dashboard
- Documentation RLS: https://supabase.com/docs/guides/auth/row-level-security
- Documentation Auth: https://supabase.com/docs/guides/auth
