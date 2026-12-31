import { requireUserId } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";

export default async function UpgradePage({
  searchParams,
}: {
  searchParams: Promise<{ limit?: string }>;
}) {
  const userId = await requireUserId();
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  const { limit } = await searchParams;

  if (user.plan === "PRO") {
    return (
      <div className="mx-auto max-w-xl px-6 py-16 text-center">
        <p className="text-lg font-medium text-gray-900">
          Vous êtes déjà sur le plan Pro. Merci pour votre confiance ! 🎉
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-12">
      {limit && (
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Vous avez atteint la limite de documents du plan gratuit ce mois-ci.
        </div>
      )}

      <h1 className="mb-2 text-2xl font-semibold text-gray-900">Passez en Pro</h1>
      <p className="mb-8 text-gray-600">
        Débloquez des devis, factures et contrats illimités, votre branding complet et les
        relances automatiques.
      </p>

      <div className="rounded-xl border-2 border-blue-600 bg-white p-6">
        <p className="text-sm font-medium text-blue-600">Pro</p>
        <p className="mb-4 text-3xl font-bold text-gray-900">
          19€ <span className="text-base font-normal text-gray-500">/ mois</span>
        </p>
        <ul className="mb-6 space-y-2 text-sm text-gray-700">
          <li>✓ Documents illimités (devis, factures, contrats)</li>
          <li>✓ Logo et couleur de marque sur tous vos documents</li>
          <li>✓ Envoi par email et relances automatiques</li>
          <li>✓ Support prioritaire</li>
        </ul>
        <form action="/api/stripe/checkout" method="POST">
          <button
            type="submit"
            className="w-full rounded-md bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700"
          >
            Passer en Pro
          </button>
        </form>
      </div>
    </div>
  );
}
