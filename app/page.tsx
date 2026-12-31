import Link from "next/link";

export default function Home() {
  return (
    <div className="flex-1">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-xl font-bold text-blue-600">Devizo</span>
        <nav className="flex items-center gap-4 text-sm font-medium text-gray-600">
          <Link href="#pricing" className="hover:text-gray-900">
            Tarifs
          </Link>
          <Link href="/login" className="hover:text-gray-900">
            Connexion
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Essayer gratuitement
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="mb-5 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          Des devis et factures pro, prêts en 2 minutes.
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600">
          Devizo est l&apos;outil des freelances qui n&apos;ont pas le temps de perdre à faire de
          la paperasse. Créez devis, factures et contrats avec votre image de marque, exportez en
          PDF et suivez vos paiements — sans tableur, sans prise de tête.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/register"
            className="rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
          >
            Commencer gratuitement
          </Link>
          <Link
            href="#pricing"
            className="rounded-md border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Voir les tarifs
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <Feature
            title="Créez en quelques clics"
            desc="Ajoutez vos lignes de prestations, la TVA et les totaux se calculent automatiquement."
          />
          <Feature
            title="Votre image de marque"
            desc="Logo, couleurs, coordonnées : vos documents ont l'air pro dès le premier envoi."
          />
          <Feature
            title="Export PDF instantané"
            desc="Téléchargez un PDF propre et partageable en un clic, prêt à envoyer à vos clients."
          />
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
          Simple et transparent
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm font-medium text-gray-500">Gratuit</p>
            <p className="mb-4 text-3xl font-bold text-gray-900">0€</p>
            <ul className="mb-6 space-y-2 text-sm text-gray-700">
              <li>✓ 3 documents par mois</li>
              <li>✓ Export PDF</li>
              <li>✓ Gestion de clients</li>
            </ul>
            <Link
              href="/register"
              className="block w-full rounded-md border border-gray-300 px-4 py-2.5 text-center text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Commencer
            </Link>
          </div>
          <div className="rounded-xl border-2 border-blue-600 bg-white p-6">
            <p className="text-sm font-medium text-blue-600">Pro</p>
            <p className="mb-4 text-3xl font-bold text-gray-900">
              19€ <span className="text-base font-normal text-gray-500">/ mois</span>
            </p>
            <ul className="mb-6 space-y-2 text-sm text-gray-700">
              <li>✓ Documents illimités</li>
              <li>✓ Branding complet (logo, couleurs)</li>
              <li>✓ Envoi par email et relances automatiques</li>
              <li>✓ Support prioritaire</li>
            </ul>
            <Link
              href="/register"
              className="block w-full rounded-md bg-blue-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-700"
            >
              Essayer Pro
            </Link>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 py-10 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Devizo. Fait pour les freelances.
      </footer>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h3 className="mb-2 font-semibold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}
