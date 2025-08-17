# Module de Création de Profils Utilisateurs

Un module complet pour la création de profils utilisateurs (agriculteurs, transporteurs, clients) avec un stepper élégant et une validation robuste.

## Fonctionnalités

✅ **Stepper en 3 étapes** : Informations de base → Détails d'activité → Récapitulatif  
✅ **Support multi-rôles** : Agriculteurs, Transporteurs, Clients  
✅ **Validation complète** : Utilise Zod pour la validation des formulaires  
✅ **Design responsive** : Interface moderne avec Tailwind CSS  
✅ **UX optimisée** : Navigation fluide, édition des étapes, indicateurs visuels  
✅ **Extensible** : Facilement extensible pour nouveaux champs/rôles  

## Structure

```
src/components/profile/
├── ProfileCreation.tsx          # Composant principal orchestrant le processus
├── Stepper.tsx                 # Composant de navigation par étapes
├── steps/
│   ├── BaseInfoStep.tsx        # Étape 1: Informations de base
│   ├── ActivityDetailsStep.tsx # Étape 2: Détails d'activité + Adresse
│   └── SummaryStep.tsx         # Étape 3: Récapitulatif + Confirmation
├── index.ts                    # Exports du module
└── README.md                   # Cette documentation

src/lib/validations/
└── profile-creation.ts         # Schémas de validation Zod
```

## Utilisation

### Utilisation basique

```tsx
import { ProfileCreation } from '@/components/profile';

function SignupPage() {
  const handleSuccess = (data) => {
    console.log('Profil créé:', data);
    // Traiter les données (API, redirection, etc.)
  };

  const handleCancel = () => {
    // Gérer l'annulation
  };

  return (
    <ProfileCreation
      onSuccess={handleSuccess}
      onCancel={handleCancel}
    />
  );
}
```

### Utilisation avancée avec personnalisation

```tsx
import { ProfileCreation } from '@/components/profile';
import type { ProfileCreationData } from '@/lib/validations/profile-creation';

function CustomSignupPage() {
  const handleSuccess = async (data: ProfileCreationData) => {
    try {
      // Envoi à l'API
      const response = await fetch('/api/profiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        // Redirection vers le dashboard
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  return (
    <div className="custom-container">
      <ProfileCreation
        onSuccess={handleSuccess}
        onCancel={() => router.push('/')}
        className="custom-styling"
      />
    </div>
  );
}
```

## Étapes du processus

### Étape 1 : Informations de base
- Type d'utilisateur (Agriculteur/Transporteur/Client)
- Type de compte (Particulier/Entreprise/Coopérative)
- Informations personnelles (nom, prénom, email, téléphone)
- Nom d'affichage

### Étape 2 : Détails d'activité
- **Adresse** (obligatoire pour tous)
- **Informations d'organisation** (pour entreprises/coopératives)
- **Détails spécifiques par rôle** :
  - **Agriculteurs** : nom de ferme, taille, produits, certifications
  - **Transporteurs** : zones de service, types de véhicules, capacités
  - **Clients** : type d'activité, volume de besoins, fréquence

### Étape 3 : Récapitulatif
- Affichage de toutes les informations saisies
- Possibilité d'éditer chaque section
- Acceptation des conditions d'utilisation
- Confirmation finale

## Types de données

```typescript
interface ProfileCreationData {
  baseInfo: BaseInfo;                    // Informations de base (obligatoire)
  address: Address;                      // Adresse (obligatoire)
  organization?: Organization;           // Organisation (si entreprise/coopérative)
  farmerDetails?: FarmerDetails;         // Détails agriculteur
  transporterDetails?: TransporterDetails; // Détails transporteur
  clientDetails?: ClientDetails;         // Détails client
  summary: Summary;                      // Acceptations et confirmations
}
```

## Validation

Le module utilise **Zod** pour la validation avec des schémas spécifiques :

- `baseInfoSchema` : Validation des informations de base
- `addressSchema` : Validation de l'adresse
- `organizationSchema` : Validation des organisations
- `farmerDetailsSchema` : Validation spécifique aux agriculteurs
- `transporterDetailsSchema` : Validation spécifique aux transporteurs  
- `clientDetailsSchema` : Validation spécifique aux clients
- `summarySchema` : Validation des acceptations finales

## Extension du module

### Ajouter un nouveau type d'utilisateur

1. **Ajouter le type dans les validations** :
```typescript
// src/lib/validations/profile-creation.ts
export const newUserTypeSchema = z.object({
  specificField: z.string().min(1, 'Champ requis'),
  // autres champs...
});
```

2. **Mettre à jour BaseInfoStep** :
```typescript
// Ajouter le nouveau type dans le tableau des options
{(['FARMER', 'TRANSPORTER', 'CLIENT', 'NEW_TYPE'] as const).map(...)}
```

3. **Ajouter la logique dans ActivityDetailsStep** :
```typescript
// Ajouter une condition pour le nouveau type
if (baseInfo.userType === 'NEW_TYPE' && newTypeDetails) {
  // Logique de rendu spécifique
}
```

### Ajouter de nouveaux champs

1. **Étendre les schémas Zod**
2. **Mettre à jour les interfaces TypeScript**
3. **Ajouter les champs dans les composants de formulaire**
4. **Mettre à jour l'affichage dans SummaryStep**

## Dépendances

- `react-hook-form` : Gestion des formulaires
- `@hookform/resolvers` : Intégration avec Zod
- `zod` : Validation des schémas
- `lucide-react` : Icônes
- `tailwindcss` : Styles
- `clsx` + `tailwind-merge` : Utilitaires CSS

## Design System

Le module suit les principes de design suivants :

- **Couleur principale** : Emerald (vert)
- **Bordures arrondies** : `rounded-xl` (12px)
- **Espacement cohérent** : Système d'espacement Tailwind
- **Typographie** : Hiérarchie claire avec font-medium/font-bold
- **États interactifs** : Hover et focus states
- **Responsive** : Mobile-first avec breakpoints MD/LG

## Accessibilité

- Labels appropriés pour tous les champs
- Navigation au clavier
- Couleurs contrastées
- Messages d'erreur descriptifs
- Structure sémantique HTML

## Contribution

Pour contribuer au module :

1. Suivre les conventions de nommage existantes
2. Ajouter la validation Zod pour tout nouveau champ
3. Maintenir la cohérence du design
4. Tester sur mobile et desktop
5. Mettre à jour cette documentation
