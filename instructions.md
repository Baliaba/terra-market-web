# TerraMarket - Instructions de développement

## 📋 Vue d'ensemble du projet

TerraMarket est une application web progressive (PWA) qui révolutionne la supply chain agricole en connectant directement les agriculteurs aux clients (particuliers et entreprises) via un réseau de transporteurs certifiés.

### 🎯 Mission
Créer une plateforme digitale qui simplifie, sécurise et optimise la vente directe de produits agricoles, en supprimant les intermédiaires et en garantissant une traçabilité complète.

### 🌟 Vision
Devenir la référence africaine de la vente directe agricole, permettant aux producteurs d'augmenter leurs revenus tout en offrant aux consommateurs des produits frais à des prix justes.

## 👥 Écosystème des utilisateurs

### 🌱 Agriculteurs
- **Profil** : Producteurs individuels ou collectifs
- **Objectif** : Vendre directement leurs récoltes sans intermédiaires
- **Besoins** : Visibilité, prix équitables, paiements sécurisés, gestion des stocks

### 🚛 Transporteurs
- **Types** : Individus avec véhicules ou entreprises de transport
- **Objectif** : Optimiser leurs tournées et revenus
- **Besoins** : Missions régulières, paiements rapides, organisation des livraisons

### 🛒 Clients
- **Types** : Particuliers, restaurants, épiceries, supermarchés
- **Objectif** : Accéder à des produits frais, locaux et de qualité
- **Besoins** : Fraîcheur garantie, livraison fiable, traçabilité, prix compétitifs

## 🛠️ Stack technique imposée

```
Frontend: Next.js 15 + TypeScript
UI/UX: Shadcn/ui + Tailwind CSS
PWA: Service Workers + Manifest
Database: In-Memory (pour le développement)
State Management: React Context + useState
Forms: React Hook Form + Zod validation
Icons: Lucide React
Animations: Framer Motion
```

## 🏗️ Architecture du projet

```
terramarket/
├── app/                    # App Router Next.js 15
│   ├── (auth)/            # Groupe d'authentification
│   ├── (agriculteur)/     # Dashboard agriculteur
│   ├── (transporteur)/    # Dashboard transporteur
│   ├── (client)/          # Dashboard client
│   ├── (public)/          # Pages publiques (homepage, marketplace)
│   └── api/               # Routes API
├── components/            # Composants réutilisables
│   ├── ui/               # Shadcn/ui components
│   ├── forms/            # Formulaires spécialisés
│   ├── dashboard/        # Composants dashboard
│   └── marketing/        # Composants homepage/marketing
├── lib/                  # Utilitaires et configurations
│   ├── types/           # Types TypeScript
│   ├── utils/           # Fonctions utilitaires
│   ├── validations/     # Schémas Zod
│   └── database/        # Base de données in-memory
├── hooks/               # Hooks personnalisés
└── public/              # Assets statiques
```

## 🎨 Directives de design

### Identité visuelle
- **Couleurs primaires** : Vert nature (#22c55e), Orange terre (#f97316)
- **Style** : Moderne, épuré, inspiré des apps comme Uber/Airbnb
- **Typographie** : Inter (system font) pour la lisibilité
- **Iconographie** : Lucide React pour la cohérence

### Principes UX
1. **Mobile-first** : Conception prioritairement mobile
2. **Simplicité** : Interface intuitive même pour les non-tech
3. **Feedback visuel** : États de chargement, succès, erreurs clairs
4. **Accessibilité** : Contraste, navigation clavier, screen readers
5. **Performance** : Temps de chargement optimisés

## 📱 Spécifications PWA

### Fonctionnalités obligatoires
- ✅ Installation sur écran d'accueil
- ✅ Fonctionnement offline pour les pages consultées
- ✅ Notifications push (nouvelles commandes, livraisons)
- ✅ Mise à jour automatique du contenu
- ✅ Responsive design adaptatif

### Configuration technique
```json
{
  "name": "TerraMarket",
  "short_name": "TerraMarket",
  "description": "Plateforme de vente directe agricole",
  "theme_color": "#22c55e",
  "background_color": "#ffffff",
  "display": "standalone",
  "orientation": "portrait"
}
```

## 🔐 Sécurité et authentification

### Système d'authentification
- **Multi-rôles** : Agriculteur, Transporteur, Client
- **Tokens JWT** stockés en mémoire uniquement (pas de localStorage)
- **Middleware de protection** des routes selon les rôles
- **Validation des permissions** côté serveur et client

### Gestion des données sensibles
- **Upload sécurisé** des documents d'identité
- **Chiffrement** des informations personnelles sensibles
- **Audit trail** des actions importantes
- **RGPD compliant** pour la gestion des données

## 💰 Modèle économique

### Sources de revenus
1. **Commission sur ventes** : 3-5% du montant des transactions
2. **Frais de livraison** : Marge sur les coûts de transport
3. **Services premium** : Analytics avancés, promotion d'annonces
4. **Abonnements** : Plans pro pour gros volumes

### Calculs automatiques
- Prix TTC = Prix agriculteur + Commission plateforme + Frais transport
- Répartition automatique des paiements entre acteurs
- Gestion des taux de change (FCFA/EUR/USD)

## 📊 KPI et métriques à tracker

### Métriques business
- **GMV** (Gross Merchandise Value) : Volume total des transactions
- **Taux de conversion** : Visiteurs → Utilisateurs inscrits
- **NPS** (Net Promoter Score) par type d'utilisateur
- **Temps moyen de livraison**
- **Taux de satisfaction des livraisons**

### Métriques techniques
- **Core Web Vitals** (LCP, FID, CLS)
- **Temps de chargement** des pages critiques
- **Taux d'erreur** des transactions
- **Uptime** de l'application

## 🌍 Contexte géographique

### Marché principal
- **Afrique de l'Ouest** (focus initial)
- **Langues** : Français, Anglais (extensible)
- **Devises** : FCFA, EUR, USD
- **Réglementation** : Conformité aux lois locales sur l'e-commerce

### Spécificités locales
- **Paiement mobile** : Intégration Orange Money, MTN Money
- **Connectivité variable** : Optimisation pour réseaux lents
- **Alphabétisation** : Interface très visuelle et intuitive

## 🚀 Roadmap de développement

### Phase 1 - MVP (Mois 1-2)
- [ ] Homepage et authentification
- [ ] Profils utilisateurs basiques
- [ ] Création/consultation d'annonces
- [ ] Système de commandes simple

### Phase 2 - Core Features (Mois 3-4)
- [ ] Paiements intégrés
- [ ] Système de livraison
- [ ] Notifications et messagerie
- [ ] Évaluations et avis

### Phase 3 - Advanced Features (Mois 5-6)
- [ ] Analytics et reporting
- [ ] Optimisations performance
- [ ] Tests utilisateurs et ajustements
- [ ] Préparation au lancement

## 📝 Standards de développement

### Code Quality
```typescript
// Exemple de composant type
interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
  isLoading?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  isLoading = false
}) => {
  // Component logic
};
```

### Conventions de nommage
- **Fichiers** : kebab-case (user-profile.tsx)
- **Composants** : PascalCase (UserProfile)
- **Variables** : camelCase (isUserLoggedIn)
- **Constants** : UPPER_SNAKE_CASE (API_BASE_URL)

### Structure des commits
```
feat(auth): add multi-role authentication system
fix(dashboard): resolve stats calculation error
docs(readme): update installation instructions
style(ui): improve mobile responsiveness
```

## 🔍 Tests et qualité

### Types de tests requis
- **Unit Tests** : Jest + React Testing Library
- **Integration Tests** : API endpoints et flux utilisateur
- **E2E Tests** : Playwright pour les parcours critiques
- **Performance Tests** : Lighthouse CI

### Critères de qualité
- **Coverage** : Minimum 80% sur les fonctions critiques
- **Performance** : Score Lighthouse > 90
- **Accessibility** : WCAG 2.1 AA compliance
- **SEO** : Score Lighthouse > 90

## 📞 Support et maintenance

### Documentation obligatoire
- **README.md** : Instructions d'installation et utilisation
- **API Documentation** : Endpoints et schemas
- **User Guide** : Guide utilisateur par rôle
- **Technical Documentation** : Architecture et décisions techniques

### Monitoring et logging
- **Error Tracking** : Sentry ou équivalent
- **Performance Monitoring** : Web Vitals tracking
- **User Analytics** : Google Analytics ou Mixpanel
- **Server Monitoring** : Uptime et performance

---

## 🎯 Objectifs de cette instruction

Ce document sert de référence unique pour :
1. **Cadrer le contexte** et la vision du projet
2. **Standardiser les pratiques** de développement
3. **Faciliter l'onboarding** des nouveaux développeurs
4. **Assurer la cohérence** tout au long du développement
5. **Documenter les décisions** architecturales importantes

**Mise à jour** : Ce document doit être mis à jour à chaque changement significatif du projet.