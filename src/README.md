# 🇹🇬 Elna Tech - Application Mobile B2B

> Plateforme de commerce B2B structurant le secteur informel en Afrique de l'Ouest

## 📱 Vue d'ensemble

**Elna Tech** est une application mobile qui transforme le commerce informel au Togo (et Afrique de l'Ouest) en fournissant transparence, sécurité et accès au crédit aux commerçants B2B.

### 🎯 Mission
Permettre aux grossistes, détaillants et artisans de :
- 📊 **Comparer les prix** du marché en temps réel
- 🔒 **Payer en sécurité** via système de séquestre (escrow)
- 💳 **Accéder au crédit** sans garantie bancaire traditionnelle

---

## 🏗️ Architecture à 3 Niveaux

### Niveau 1️⃣ : Transparence des Prix
**Objectif** : Établir une référence de prix et connecter l'offre et la demande

**Fonctionnalités disponibles :**
- ✅ Catalogue B2B avec prix visibles
- ✅ Comparaison de prix multi-vendeurs
- ✅ Historique des prix (7 jours)
- ✅ Tendances de marché (↑ hausse, ↓ baisse)
- ✅ Alertes de prix
- ✅ Prix vérifiés par agents terrain

**Écrans :**
- `PricesScreen.tsx` - Transparence des prix
- `SearchScreen.tsx` - Marketplace avec filtres
- `HomeScreen.tsx` - Prix du jour

---

### Niveau 2️⃣ : Sécurisation des Transactions
**Objectif** : Créer la confiance via paiement en séquestre (escrow)

**Fonctionnalités disponibles :**
- ✅ Paiement en séquestre (escrow)
- ✅ Validation OTP à la livraison
- ✅ Facturation numérique automatique
- ✅ Paiement Flooz (Moov) & T-Money (Togocom)
- ✅ Wallet électronique intégré
- ✅ Carnet d'adresses professionnel B2B
- ✅ Suivi de commande en temps réel

**Écrans :**
- `OrdersScreen.tsx` - Liste des commandes
- `OrderDetailScreen.tsx` - Détail avec validation OTP
- `PaymentScreen.tsx` - Paiement Flooz/T-Money/Wallet
- `ContactsScreen.tsx` - Carnet d'adresses B2B

---

### Niveau 3️⃣ : Accès au Crédit
**Objectif** : Scoring passif pour débloquer services financiers

**Fonctionnalités disponibles :**
- ✅ Score de crédit (0-100) basé sur historique réel
- ✅ Grades (A+, B+, C, etc.)
- ✅ Limite de crédit personnalisée
- ✅ Avances de trésorerie (cash advance)
- ✅ Buy Now, Pay Later (BNPL) - 3 mois sans intérêt
- ✅ Dashboard financier
- ✅ Facteurs de scoring pondérés
- ✅ Gamification (succès débloqués)
- ✅ Paliers progressifs

**Écrans :**
- `CreditScreen.tsx` - Score et offres de crédit
- `CashAdvanceScreen.tsx` - Demande d'avance instantanée
- `ProfileScreen.tsx` - Vue d'ensemble performances

---

## 🖥️ Écrans disponibles

### Navigation principale (6 onglets)

1. **🏠 Accueil** (`HomeScreen.tsx`)
   - Bannière crédit disponible
   - Prix du jour avec tendances
   - Commandes récentes
   - Vendeurs recommandés
   - Quick actions (Recharger, Commander, Crédit, Offres)

2. **🔍 Recherche** (`SearchScreen.tsx`)
   - Barre de recherche avancée
   - Filtres (prix, zone, catégorie)
   - Recherches récentes
   - Produits avec stock en temps réel
   - Indicateurs "Stock bas"

3. **📊 Prix** (`PricesScreen.tsx`)
   - Comparaison prix min/max/moyen
   - Slider visuel de prix
   - Tendances 7 jours (graphique)
   - Meilleurs deals vérifiés
   - Alertes de prix personnalisées

4. **💳 Crédit** (`CreditScreen.tsx`)
   - Score de crédit détaillé (92/100 = A+)
   - Facteurs de scoring pondérés
   - Offres BNPL (3 mois sans intérêt)
   - Historique crédit avec impacts
   - Paliers à débloquer
   - Succès gamifiés

5. **📦 Commandes** (`OrdersScreen.tsx`)
   - Commandes actives vs terminées
   - Statuts en temps réel
   - Système escrow visible
   - Validation OTP
   - Contact vendeur

6. **👤 Profil** (`ProfileScreen.tsx`)
   - Statistiques performances
   - Score crédit résumé
   - Wallet balance
   - Paiements Flooz/T-Money
   - Paramètres

### Écrans secondaires

7. **📋 Détail Commande** (`OrderDetailScreen.tsx`)
   - Timeline de livraison
   - Validation OTP à 6 chiffres
   - Infos vendeur vérifiées
   - Montant en escrow visible
   - Détail des articles

8. **💰 Paiement** (`PaymentScreen.tsx`)
   - Choix méthode (Flooz / T-Money / Wallet)
   - Input numéro +228
   - Récapitulatif avec frais escrow (1%)
   - Confirmation de paiement
   - Sécurité visible

9. **📇 Contacts B2B** (`ContactsScreen.tsx`)
   - Fournisseurs et clients séparés
   - Stats par contact (commandes, montant, dernier achat)
   - Notes professionnelles
   - Actions rapides (Appeler, Message)
   - Recherche et filtres

10. **💸 Avance de trésorerie** (`CashAdvanceScreen.tsx`)
    - Montant disponible basé sur score
    - Choix délai (7/15/30 jours)
    - Calcul frais (2%/3%/5%)
    - Éligibilité visible
    - Approbation instantanée

### 🆕 Nouveaux écrans essentiels

11. **🎯 Onboarding** (`OnboardingScreen.tsx`)
    - 4 slides de présentation
    - Explication des 3 niveaux
    - Sélection type utilisateur (Acheteur/Vendeur)
    - Progression visuelle
    - Skip option

12. **🔔 Notifications** (`NotificationsScreen.tsx`)
    - Alertes prix, commandes, crédit
    - Filtres (Toutes / Non lues)
    - Actions rapides par notification
    - Statuts colorés
    - Marquer tout comme lu

13. **📦 Détail Produit** (`ProductDetailScreen.tsx`)
    - Galerie photos produit
    - Historique des prix
    - Sélecteur quantité
    - Infos vendeur vérifiées
    - Produits similaires
    - Favoris & Partage

14. **➕ Ajouter Produit** (`AddProductScreen.tsx`)
    - Formulaire en 3 étapes
    - Upload photos (max 6)
    - Prix avec réduction
    - Gestion stock (min/max)
    - Caractéristiques détaillées
    - Aperçu temps réel

15. **💰 Wallet Détaillé** (`WalletScreen.tsx`)
    - Solde avec option masquer
    - Historique complet transactions
    - Filtres (Entrées/Sorties)
    - Quick actions (Recharger, Envoyer, Retirer)
    - Stats totales (Reçu vs Dépensé)
    - Statuts transactions (Complété, En attente, Escrow)

---

## 🎨 Design System

### Couleurs stratégiques

```css
/* Primary - Confiance & Argent */
--primary-main: #10B981;
--primary-dark: #059669;
--primary-light: #34D399;

/* Secondary - Paiement mobile local */
--flooz-green: #00A859;  /* Moov Money */
--tmoney-orange: #FF6B00; /* Togocom */

/* Status */
--success: #10B981;
--warning: #F59E0B;
--error: #EF4444;
--info: #3B82F6;
```

### Principes mobile-first

- ✅ **Touch targets** : 44-48px minimum
- ✅ **Typographie** : Inter, min 14px
- ✅ **Contraste élevé** : Lisible en plein soleil
- ✅ **Icônes + texte** : Faible littératie numérique
- ✅ **Offline-ready** : Connexion intermittente
- ✅ **Économie de batterie** : Pas d'animations lourdes

---

## 💡 Innovations contextuelles

### Adaptations Afrique de l'Ouest

1. **Paiement mobile local**
   - Intégration Flooz (Moov) et T-Money (Togocom)
   - Indicatif +228 (Togo) par défaut
   - Couleurs officielles des opérateurs

2. **Système de séquestre**
   - Paiement bloqué jusqu'à livraison
   - Validation OTP à 6 chiffres
   - Frais transparents (1%)
   - Protection anti-fraude

3. **Scoring crédit passif**
   - Basé sur transactions réelles (pas de banque)
   - Grades simples (A+, B+, C)
   - Déblocage progressif de services
   - Gamification pour engagement

4. **Zones géographiques**
   - Tokoin, Adidogomé, Agoè, Nyékonakpoé (Lomé)
   - Affichage systématique de la zone
   - Filtres par quartier

5. **Secteurs verticaux**
   - **Alimentation** : Riz, Huile, Sucre (volume élevé)
   - **Construction** : Ciment, Fer, Bois (crédit élevé)

---

## 📊 Modèle économique

### Sources de revenus

| Source | Taux | Phase |
|--------|------|-------|
| Commission transactions | 1.5% | MVP |
| Frais escrow | 1% | MVP |
| Avances de trésorerie | 2-5% | Scale |
| BNPL facilitation | 3-5% | Scale |
| Abonnements Premium | 10,000 F/mois | Monétisation |
| Vérification tierce | 5,000-15,000 F | Monétisation |

### KPIs MVP (6 mois)

- 🎯 200+ commerçants actifs
- 🎯 1,000+ transactions/mois
- 🎯 500M FCFA volume/mois
- 🎯 95%+ satisfaction escrow

---

## 🚀 Stack technique

### Frontend
- **Framework** : React + TypeScript
- **Styling** : Tailwind CSS v4
- **Icons** : Lucide React
- **Mobile Preview** : Responsive frame (iPhone 14 Pro - 812px)

### Backend (Recommandé)
- **BaaS** : Supabase
- **Database** : PostgreSQL
- **Auth** : Supabase Auth + OTP SMS
- **Storage** : Supabase Storage (photos produits)
- **Paiement** : API Flooz/T-Money (à intégrer)

---

## 📁 Structure du projet

```
/
├── App.tsx                          # Navigation principale (6 tabs)
├── components/
│   ├── screens/
│   │   ├── HomeScreen.tsx           # 🏠 Accueil avec crédit
│   │   ├── SearchScreen.tsx         # 🔍 Marketplace
│   │   ├── PricesScreen.tsx         # 📊 Transparence prix
│   │   ├── CreditScreen.tsx         # 💳 Score & BNPL
│   │   ├── OrdersScreen.tsx         # 📦 Commandes
│   │   ├── ProfileScreen.tsx        # 👤 Profil
│   │   ├── OrderDetailScreen.tsx    # 📋 Détail + OTP
│   │   ├── PaymentScreen.tsx        # 💰 Paiement
│   │   ├── ContactsScreen.tsx       # 📇 Carnet B2B
│   │   └── CashAdvanceScreen.tsx    # 💸 Avance
│   └── [autres composants UI]
├── guidelines/
│   └── Guidelines.md                # 📖 Stratégie complète
└── README.md                        # 📄 Ce fichier
```

---

## 🎯 Prochaines étapes (Roadmap)

### Phase MVP (Mois 1-6)
- [ ] Intégration API Flooz/T-Money réelles
- [ ] KYC basique (vérification téléphone + photo)
- [ ] Système de notation vendeur/acheteur
- [ ] Chat vendeur-acheteur
- [ ] Notification push (Firebase)
- [ ] Mode offline (cache local)
- [ ] Onboarding nouveaux utilisateurs

### Phase Scale (Mois 6-12)
- [ ] Partenariats microfinance (FUCEC, WAGES)
- [ ] Agent terrain pour vérification prix
- [ ] Expansion zones (Kara, Sokodé, Kpalimé)
- [ ] Version iOS (actuellement web/Android preview)
- [ ] Analytics avancés pour vendeurs
- [ ] Programme de parrainage

### Phase Monétisation (Mois 12-24)
- [ ] Abonnements Premium
- [ ] API pour partenaires B2B
- [ ] Assurance transaction (partenaire)
- [ ] Livraison intégrée
- [ ] Formation commerçants (certification)

---

## 🤝 Partenaires stratégiques

### Essentiels
- 📱 **Mobile Money** : Flooz (Moov Africa), T-Money (Togocom)
- 🏦 **Microfinance** : FUCEC-Togo, WAGES
- 👥 **Associations** : Chambres de commerce, groupements artisans
- 🔍 **Vérificateurs** : Agents terrain indépendants

### Nice-to-Have
- 🛡️ **Assurances** : Protection transactions haute valeur
- 🚚 **Logistique** : Partenaires livraison
- 📚 **Formation** : ONG entrepreneuriat

---

## 📞 Contact & Support

**Email** : contact@elnatech.tg  
**Téléphone** : +228 XX XX XX XX  
**Adresse** : Lomé, Tokoin - Togo 🇹🇬

---

## 📜 Licence

© 2026 Elna Tech. Tous droits réservés.

**Made in Togo with ❤️**

---

## 🌟 Pourquoi Elna Tech fonctionne ?

1. **Mobile-first** : Adapté à l'équipement principal
2. **Problème réel** : Méfiance + accès au crédit
3. **Valeur immédiate** : Transparence avant monétisation
4. **Data exclusive** : Historique transactionnel unique
5. **Local-first** : Contexte togolais (Flooz, zones, secteurs)
6. **Effet réseau** : Plus d'utilisateurs = meilleur scoring

---

**Version** : 1.0.0  
**Dernière mise à jour** : Janvier 2026