# 🚀 ELNA TECH - GUIDE DE DÉPLOIEMENT PRODUCTION

## 📋 Table des matières

1. [Pré-requis](#pré-requis)
2. [Configuration Supabase](#configuration-supabase)
3. [Intégrations API](#intégrations-api)
4. [Déploiement Mobile](#déploiement-mobile)
5. [Tests & Validation](#tests--validation)
6. [Monitoring & Maintenance](#monitoring--maintenance)
7. [Checklist de lancement](#checklist-de-lancement)

---

## 🔧 PRÉ-REQUIS

### Comptes nécessaires

- ✅ **Supabase** (gratuit jusqu'à 500MB) - [supabase.com](https://supabase.com)
- ✅ **Vercel** (pour web app) - [vercel.com](https://vercel.com)
- ✅ **Moov Africa** (API Flooz) - Contact commercial Moov Togo
- ✅ **Togocom** (API T-Money) - Contact commercial Togocom
- ✅ **Twilio** ou **Africa's Talking** (SMS OTP) - [twilio.com](https://twilio.com)
- ✅ **Google Play Console** (Android) - $25 one-time

### Budget initial estimé

| Service | Coût | Fréquence |
|---------|------|-----------|
| Supabase Pro | $25/mois | Mensuel |
| SMS OTP (Twilio) | $0.05/SMS × ~500 | Variable |
| Google Play | $25 | One-time |
| Domain .tg | ~15,000 FCFA | Annuel |
| **Total Mois 1** | **~$100** | - |

---

## 🗄️ CONFIGURATION SUPABASE

### Étape 1 : Créer le projet

```bash
# 1. Aller sur supabase.com et créer un projet
# 2. Noter les credentials :
#    - Project URL
#    - Anon Key
#    - Service Role Key
```

### Étape 2 : Exécuter le schéma

```bash
# Dans le SQL Editor de Supabase
# Copier-coller le contenu de /supabase/schema.sql
# Exécuter le script (prend ~30 secondes)
```

### Étape 3 : Configurer l'authentification

**Dashboard Supabase → Authentication → Settings**

```json
{
  "site_url": "https://elnatech.tg",
  "redirect_urls": ["https://elnatech.tg/*"],
  "jwt_expiry": 3600,
  "disable_signup": false,
  "external_email_enabled": false,
  "external_phone_enabled": true,
  "sms_provider": "twilio",
  "sms_template": "Votre code Elna Tech: {{ .Code }}"
}
```

### Étape 4 : Configuration Twilio pour SMS

**Dashboard Supabase → Authentication → Providers → Phone**

```
Provider: Twilio
Account SID: ACxxxxxxxxxxxxx (depuis Twilio)
Auth Token: xxxxxxxxxxxxxxx (depuis Twilio)
Sender: +228XXXXXXXX (numéro Twilio ou local)
```

### Étape 5 : Storage pour photos

**Dashboard Supabase → Storage**

```bash
# Créer 3 buckets :
1. product-photos (public)
2. kyc-documents (private)
3. dispute-evidence (private)

# Policies RLS :
# product-photos : public read, sellers can upload
# kyc-documents : only user can read/upload
# dispute-evidence : only involved parties can read
```

### Étape 6 : Variables d'environnement

Créer `.env.local` :

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc... (secret!)

# Flooz API
FLOOZ_API_URL=https://api.moov-africa.tg/v1
FLOOZ_API_KEY=xxxxxxxxxxxxx
FLOOZ_MERCHANT_ID=xxxxxxxxxxxxx

# T-Money API
TMONEY_API_URL=https://api.togocom.tg/v1
TMONEY_API_KEY=xxxxxxxxxxxxx
TMONEY_MERCHANT_ID=xxxxxxxxxxxxx

# SMS Provider (Twilio)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxx
TWILIO_PHONE_NUMBER=+228XXXXXXXX

# App Config
NEXT_PUBLIC_APP_URL=https://elnatech.tg
NODE_ENV=production
```

---

## 💳 INTÉGRATIONS API

### 1. Flooz (Moov Africa)

**Documentation** : Contacter Moov Togo +228 90 00 00 00

#### Endpoints nécessaires :

```typescript
// 1. Initier paiement
POST https://api.moov-africa.tg/v1/payments/init
{
  "amount": 189100,
  "currency": "XOF",
  "phone": "+22890123456",
  "reference": "TG-2451",
  "callback_url": "https://elnatech.tg/api/callback/flooz"
}

// 2. Vérifier statut
GET https://api.moov-africa.tg/v1/payments/{transaction_id}

// 3. Reverse transaction (remboursement)
POST https://api.moov-africa.tg/v1/payments/{transaction_id}/refund
```

#### Callback handler à créer :

```typescript
// /api/callback/flooz.ts
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { transaction_id, status, reference } = req.body;
  
  if (status === 'SUCCESS') {
    // 1. Update order status to 'paid'
    // 2. Add funds to escrow
    // 3. Notify buyer & seller
  }
  
  res.status(200).json({ received: true });
}
```

### 2. T-Money (Togocom)

**Documentation** : Contacter Togocom Business +228 92 00 00 00

Structure similaire à Flooz :

```typescript
POST https://api.togocom.tg/v1/payment/initiate
GET https://api.togocom.tg/v1/payment/status/{id}
POST https://api.togocom.tg/v1/payment/refund
```

### 3. SMS OTP (Twilio)

**Déjà configuré via Supabase Auth** ✅

Mais pour SMS custom (notifications) :

```typescript
// /lib/sms.ts
import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function sendSMS(to: string, message: string) {
  await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: to
  });
}

// Exemples d'usage :
// - Notification commande livrée
// - Rappel remboursement avance
// - Alerte prix
```

---

## 📱 DÉPLOIEMENT MOBILE

### Option A : Progressive Web App (PWA) - RECOMMANDÉ POUR MVP

**Avantages** : Pas d'approbation store, déploiement immédiat, mises à jour instantanées

#### 1. Configuration PWA

```json
// public/manifest.json
{
  "name": "Elna Tech",
  "short_name": "Elna",
  "description": "Commerce B2B au Togo",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#10B981",
  "theme_color": "#10B981",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

#### 2. Service Worker

```javascript
// public/sw.js
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('elna-v1').then((cache) => {
      return cache.addAll([
        '/',
        '/offline.html',
        '/styles/globals.css'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
```

#### 3. Déploiement sur Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Login
vercel login

# Déployer
vercel --prod

# Custom domain
vercel domains add elnatech.tg
```

### Option B : React Native (pour App Store native)

**Pour Phase 2 (6-12 mois)**

```bash
# Conversion en React Native
npx react-native init ElnaTech

# Utiliser react-native-web pour réutiliser 80% du code
# Ajouter :
# - Push notifications (Firebase)
# - Deep linking
# - App icons & splash screens
```

---

## ✅ TESTS & VALIDATION

### Phase 1 : Tests Internes (Semaine 1)

**Checklist :**

- [ ] Créer 5 comptes test (3 acheteurs, 2 vendeurs)
- [ ] Ajouter 10 produits de chaque vendeur
- [ ] Faire 20 commandes test (mix Flooz/T-Money/Wallet)
- [ ] Tester validation OTP (6 chiffres)
- [ ] Vérifier libération escrow
- [ ] Créer 2 litiges test
- [ ] Demander 3 avances de trésorerie
- [ ] Vérifier calcul score crédit
- [ ] Tester notifications (push + SMS)
- [ ] Performance sur 3G/4G

### Phase 2 : Pilot Program (Semaines 2-6)

**20 commerçants à Tokoin**

#### Sélection :
- 10 acheteurs (boutiques, kiosques)
- 10 vendeurs (grossistes alimentaires)
- Mix tech-savvy + novices

#### Onboarding :
```
Jour 1 : Formation groupe (30 personnes max)
  - 9h-10h : Présentation Elna Tech
  - 10h-11h : Demo live app
  - 11h-12h : Installation + KYC
  
Jour 2-5 : Support individuel WhatsApp
  - Groupe WhatsApp dédié pilote
  - Réponse < 1h aux questions
  - Agent terrain disponible
  
Semaine 2-6 : Utilisation autonome
  - Call hebdo retour d'expérience
  - Ajustements UX si besoin
  - Documentation des cas d'usage
```

#### KPIs à surveiller :
- Taux d'activation (> 80%)
- Nombre transactions/user/semaine (> 2)
- Taux de satisfaction (> 4/5)
- Bugs critiques (0 toléré)
- Temps moyen résolution litige (< 48h)

### Phase 3 : Lancement Public (Semaine 7+)

**Ouverture à tous Lomé**

- Marketing digital (Facebook, WhatsApp Status)
- Flyers dans 10 marchés (Tokoin, Adidogomé, Agoè)
- Partenariats associations de commerçants
- Incentive : 5 premières transactions sans frais

---

## 📊 MONITORING & MAINTENANCE

### Outils recommandés

**1. Supabase Dashboard**
- Real-time database
- Auth logs
- Storage usage
- API requests

**2. Vercel Analytics**
- Page views
- Performance metrics
- Error tracking

**3. Sentry (erreurs)**
```bash
npm install @sentry/nextjs

# sentry.config.js
Sentry.init({
  dsn: "https://xxxxx@sentry.io/xxxxx",
  environment: "production",
  tracesSampleRate: 1.0,
});
```

**4. Google Analytics 4**
- User behavior
- Conversion funnels
- Retention

### Alertes critiques

**À configurer :**

```
❌ API Flooz/T-Money down → SMS immediate équipe
❌ Supabase down → Switch mode offline
⚠️ Escrow mismatch → Notification admin
⚠️ Dispute non résolu >48h → Escalation
📊 Transactions/jour < 50% moyenne → Investigation
```

### Backups

**Supabase** : Backup automatique quotidien (inclus Pro plan)

**Manuel hebdo** :
```bash
# Export full database
pg_dump -h db.xxx.supabase.co -U postgres elnatech > backup_$(date +%Y%m%d).sql

# Upload to S3 or Google Drive
```

---

## 🎯 CHECKLIST DE LANCEMENT

### Pré-Lancement (J-7)

- [ ] Base de données Supabase opérationnelle
- [ ] Tous les triggers/functions SQL testés
- [ ] RLS policies activées et validées
- [ ] API Flooz connectée et testée (10 transactions)
- [ ] API T-Money connectée et testée (10 transactions)
- [ ] SMS OTP fonctionnel (+228 numéros)
- [ ] PWA installable sur Android
- [ ] Mode offline basique actif
- [ ] 15 écrans testés mobile (Android 9+)
- [ ] 20 commerçants pilote formés
- [ ] Groupe WhatsApp support créé
- [ ] Documentation utilisateur (FR) ready
- [ ] Conditions générales validées juriste
- [ ] Licence mobile money obtenue
- [ ] Domaine elnatech.tg configuré
- [ ] Certificat SSL actif
- [ ] Analytics installé
- [ ] Monitoring erreurs actif
- [ ] Plan de communication prêt

### Jour J (Lancement)

- [ ] 6h : Backup database
- [ ] 7h : Deploy production Vercel
- [ ] 8h : Tests smoke (10 actions critiques)
- [ ] 9h : Annonce WhatsApp pilote
- [ ] 10h : Post Facebook/Instagram
- [ ] 11h : Distribution flyers Tokoin
- [ ] 12h-18h : Support live (2 personnes)
- [ ] 19h : Debrief équipe
- [ ] 20h : Rapport J+0

### Semaine 1 Post-Lancement

- [ ] Monitoring 24/7 actif
- [ ] Support < 2h response time
- [ ] Call quotidien équipe
- [ ] Tracking KPIs dashboard
- [ ] Ajustements rapides UX si needed
- [ ] Documentation bugs/features demandées
- [ ] Communication progrès pilote

---

## 💰 BUSINESS METRICS À SUIVRE

### Jour 1-7

| Métrique | Objectif J+7 | Critique si |
|----------|--------------|-------------|
| Inscriptions | 50+ | < 20 |
| Transactions | 30+ | < 10 |
| Volume (FCFA) | 5M+ | < 1M |
| Taux activation | 80%+ | < 60% |
| Bugs critiques | 0 | > 2 |

### Mois 1

| Métrique | Objectif M+1 | Critique si |
|----------|--------------|-------------|
| Users actifs | 200+ | < 100 |
| Transactions | 1,000+ | < 500 |
| Volume | 500M FCFA | < 250M |
| Rétention J+30 | 50%+ | < 30% |
| NPS | 50+ | < 30 |

---

## 🆘 PLAN D'URGENCE

### Scénarios critiques

**1. Supabase down**
```
→ Activer mode offline total
→ Transactions en cache local
→ Sync auto quand retour online
→ SMS utilisateurs "Maintenance 1h"
```

**2. API Flooz/T-Money down**
```
→ Désactiver méthode temporairement
→ Forcer Wallet only
→ Message clair utilisateur
→ Contact hotline opérateur
```

**3. Fraude détectée**
```
→ Freeze compte suspect
→ Escalation équipe sécurité
→ Analyse historique transactions
→ Contact police si >1M FCFA
```

**4. Bug critique app**
```
→ Hotfix < 1h
→ Redeploy Vercel
→ Communication transparente
→ Compensation (ex: 1 transaction gratuite)
```

---

## 📞 CONTACTS CLÉS

### Technique

- **Dev Lead** : +228 XX XX XX XX
- **Supabase Support** : support@supabase.com
- **Vercel Support** : Tier 1 (gratuit)

### Business

- **Moov Africa** : +228 90 00 00 00
- **Togocom** : +228 92 00 00 00
- **FUCEC (Microfinance)** : +228 XX XX XX XX

### Légal

- **Avocat** : Me. Xxx (+228 XX XX XX XX)
- **Comptable** : +228 XX XX XX XX

---

## ✅ PRÊT POUR LE LANCEMENT !

**Temps estimé configuration complète** : 2-3 semaines

**Étapes critiques :**
1. Supabase setup (2 jours)
2. API Flooz/T-Money (1 semaine - délais admin)
3. Tests internes (1 semaine)
4. Pilot program (4 semaines)
5. 🚀 **Lancement public**

**Budget total MVP (6 mois)** : 7-8M FCFA

**ROI attendu Mois 6** : 750K FCFA/mois (commissions)

---

**Dernière mise à jour** : Janvier 2026
**Contact** : tech@elnatech.tg

**Made in Togo 🇹🇬 with 💚**
