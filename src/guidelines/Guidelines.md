# Elna Tech - Guidelines Stratégiques

## Vision Générale
Application mobile B2B pour structurer le commerce informel en Afrique de l'Ouest (Togo - Lomé).
Architecture en **3 niveaux** pour transformer progressivement l'écosystème commercial.

---

## Architecture à Trois Niveaux

### Niveau 1 : Transparence des Prix & Découverte de Marché
**Objectif** : Établir une référence de prix et connecter l'offre et la demande.

**Fonctionnalités clés :**
- **Catalogue B2B** où les commerçants listent produits/services avec prix visibles
- **Carnet de commandes** pour suivre les transactions et créer un historique
- **Place de marché** permettant de signaler besoins (acheteurs) et disponibilités (vendeurs)
- **Estimation de matériaux** pour devis rapides et standardisés
- **Inventory visuel** pour artisans avec stock mobile (mécaniciens, réparateurs)
- **Prédicteur de demande** pour marchés de gros (alimentation, produits frais)

**Adaptations d'idées :**
- Project Management Platform → Carnet de commandes avec prix transparents
- Materials estimation app → Devis rapides pour quincaillerie/matériaux
- Farmers Market predictor → Place de marché B2B avec signal demande/offre
- Visual Inventory System → Catalogue mobile pour artisans

---

### Niveau 2 : Sécurisation des Transactions & Confiance
**Objectif** : Créer la confiance là où elle fait défaut via le système de séquestre.

**Fonctionnalités clés :**
- **Paiement en séquestre** : L'argent est bloqué jusqu'à confirmation de livraison
- **Facturation numérique** liée à chaque commande
- **Validation OTP** à la livraison pour débloquer le paiement au vendeur
- **Carnet d'adresses professionnel** avec notes et suivi des interactions
- **Vérification tierce partie** pour transactions à haute valeur (optionnel)
- **Wallet électronique** intégré pour faciliter les transactions

**Adaptations d'idées :**
- Get Paid the Second You Deliver → Système de séquestre avec auto-invoicing
- Trade Show Follow-up Tool → Carnet relationnel B2B structuré
- VIN Analysis Tool → Service de vérification/certification par agent local

---

### Niveau 3 : Accès au Crédit via Scoring de Données
**Objectif** : Fidéliser les utilisateurs et créer un écosystème vertueux financier.

**Fonctionnalités clés :**
- **Score de crédit informel** basé sur l'historique de transactions
- **Avances de trésorerie** sur encours pour commerçants fiables
- **Micro-crédits** via partenariats avec institutions financières
- **Buy Now, Pay Later (BNPL)** pour matériel professionnel
- **Dashboard financier** : CA, régularité paiements, fiabilité
- **Profil de crédibilité** qui débloque services progressivement

**Métriques de scoring :**
- Volume de transactions
- Régularité des paiements
- Taux de litiges
- Ancienneté sur la plateforme
- Notes et avis reçus
- Secteur d'activité

**Adaptations d'idées :**
- Income verification app → Scoring passif capturant l'historique réel
- Invoice verification software → Gestion financière avancée

---

## Stratégie MVP

### Focus Secteur Vertical
**Choisir UN secteur pour démarrer :**

**Option A : Matériaux de Construction**
- Cible : Fournisseurs de matériaux → Artisans (maçons, menuisiers)
- Produits : Ciment, fer, bois, quincaillerie
- Avantage : Transactions fréquentes, besoin de crédit élevé

**Option B : Alimentation (Grossistes)**
- Cible : Grossistes alimentaires → Détaillants (boutiques, kiosques)
- Produits : Riz, huile, sucre, produits de base
- Avantage : Volume élevé, rotation rapide, marché immense

### Phases de Déploiement

**Phase 1 - MVP (0-6 mois)**
- Catalogue B2B simple
- Paiement sécurisé (escrow)
- Validation OTP
- Version mobile-first (Android)
- Focus 1 secteur vertical
- Zone test : Lomé (Tokoin, Adidogomé)

**Phase 2 - Scale (6-12 mois)**
- Élargissement autres secteurs
- Introduction du scoring crédit
- Partenariats institutions financières
- Expansion géographique (autres quartiers)
- Analytics et prédictions

**Phase 3 - Monétisation (12-24 mois)**
- Commission sur transactions (1-2%)
- Frais sur services financiers (3-5%)
- Abonnements premium (visibilité, analytics)
- Services de vérification payants
- API pour partenaires

---

## Principes de Design Mobile-First

### Contexte Utilisateur Afrique de l'Ouest
- **Téléphones** : Android milieu de gamme (5-6")
- **Connexion** : Intermittente, optimiser pour offline
- **Littératie** : Variable, icônes + texte obligatoires
- **Batterie** : Limitée, éviter animations lourdes
- **Paiement** : Flooz (Moov), T-Money (Togocom)

### Design System
- **Couleurs** : Vert (#10B981) pour confiance/argent
- **Paiements** : Flooz vert (#00A859), T-Money orange (#FF6B00)
- **Typographie** : Inter, tailles généreuses (min 14px)
- **Touch targets** : Minimum 44px (recommandé 48px)
- **Contraste** : Élevé pour lisibilité plein soleil

---

## Modèle Économique

### Sources de Revenus
1. **Commission transactions** : 1.5% par transaction sécurisée
2. **Services financiers** :
   - Avances de trésorerie : 3-5% de frais
   - Facilitation micro-crédit : Commission partenaire
   - BNPL : Frais marchand + intérêts acheteur
3. **Abonnements Premium** :
   - Vendeur Pro : 10,000 FCFA/mois (visibilité accrue)
   - Analytics avancés : 5,000 FCFA/mois
4. **Vérification tierce** : 5,000-15,000 FCFA par transaction

### Proposition de Valeur

**Pour les Acheteurs (Détaillants) :**
- Trouver meilleurs prix du marché
- Payer en toute sécurité
- Accéder au crédit sans garantie
- Professionnaliser leur approvisionnement

**Pour les Vendeurs (Grossistes) :**
- Élargir leur clientèle
- Réduire risques impayés
- Obtenir paiement immédiat (moins escrow)
- Développer relation client structurée

---

## Indicateurs de Succès (KPIs)

### Phase MVP
- 200+ commerçants actifs (100 vendeurs, 100 acheteurs)
- 1,000+ transactions/mois
- 95%+ taux de satisfaction escrow
- 500,000,000 FCFA volume transactionnel/mois

### Phase Scale
- 5,000+ utilisateurs actifs
- 10,000+ transactions/mois
- 50+ partenariats micro-crédit
- 80%+ utilisateurs avec score crédit
- 2,000,000,000 FCFA volume/mois

---

## Risques & Mitigations

### Risques Identifiés
1. **Adoption lente** → Marketing terrain + agents locaux
2. **Fraude** → KYC strict + vérification progressive
3. **Liquidité escrow** → Partenariat banque/fintech
4. **Résistance au changement** → Formation + support dédié
5. **Concurrence** → Focus niche verticale + avantage data

### Atouts Concurrentiels
- **Data exclusive** : Historique transactionnel réel
- **Confiance** : Système escrow éprouvé
- **Local-first** : Adapté contexte togolais
- **Réseau effet** : Plus d'utilisateurs = meilleur scoring
- **Verticale** : Expertise sectorielle profonde

---

## Partenariats Stratégiques

### Essentiels
- **Mobile Money** : Flooz (Moov), T-Money (Togocom)
- **Microfinance** : FUCEC-Togo, WAGES
- **Associations** : Chambres de commerce, groupements artisans
- **Vérificateurs** : Agents terrain indépendants

### Nice-to-Have
- **Assurances** : Protection transactions haute valeur
- **Logistique** : Partenaires livraison
- **Formation** : ONG entrepreneuriat

---

## Roadmap Technique

### Stack Recommandé
- **Frontend Mobile** : React Native + Expo
- **Backend** : Supabase (BaaS)
- **Paiement** : API Flooz/T-Money
- **Database** : PostgreSQL (Supabase)
- **Auth** : Supabase Auth + OTP SMS
- **Storage** : Supabase Storage (photos produits)

### Fonctionnalités Critiques MVP
- [x] Authentification OTP
- [x] Catalogue produits
- [x] Système escrow
- [x] Wallet électronique
- [x] Validation livraison OTP
- [ ] Intégration Flooz/T-Money
- [ ] KYC basique
- [ ] Système de notation
- [ ] Chat vendeur-acheteur

---

**Date de dernière mise à jour** : Janvier 2026  
**Version** : 1.0
