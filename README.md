# Devizo

Devis, factures et contrats professionnels pour freelances — export PDF, branding personnalisé et abonnement payant intégré.

## Stack

- Next.js 16 (App Router, TypeScript, Tailwind CSS)
- Prisma + SQLite en local (compatible PostgreSQL en production)
- Auth.js (NextAuth v5) — authentification par email/mot de passe
- @react-pdf/renderer — génération des PDF
- Stripe — abonnement mensuel (plan Pro)

## Démarrer en local

```bash
npm install
npx prisma migrate dev
npm run dev
```

L'application tourne sur http://localhost:3000.

## Variables d'environnement

Copiez `.env.example` vers `.env` et complétez :

- `DATABASE_URL` — par défaut SQLite (`file:./dev.db`), à remplacer par une URL PostgreSQL en production (ex. Supabase, Neon)
- `AUTH_SECRET` — chaîne aléatoire longue (`openssl rand -base64 32`)
- `NEXTAUTH_URL` / `NEXT_PUBLIC_APP_URL` — URL publique de l'application
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_ID_PRO`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — à créer dans votre tableau de bord Stripe (mode test puis live)

## Déploiement (Vercel conseillé)

1. Créez une base PostgreSQL (Supabase/Neon) et mettez à jour `DATABASE_URL`
2. `npx prisma migrate deploy` lors du build
3. Renseignez les variables Stripe (clé secrète, webhook, price id du plan Pro)
4. Configurez un webhook Stripe pointant vers `/api/stripe/webhook` (événements `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`)
5. Déployez sur Vercel en branchant ce dépôt GitHub

## Fonctionnalités

- Création de devis, factures et contrats avec lignes de prestations, TVA et totaux automatiques
- Export PDF avec logo, couleur de marque et informations de l'entreprise
- Gestion des clients
- Plan gratuit limité (3 documents/mois) et plan Pro illimité via Stripe
