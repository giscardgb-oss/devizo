import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth-helpers";
import { updateSettings } from "@/lib/actions/settings";
import { LogoUpload } from "@/components/logo-upload";

export default async function SettingsPage() {
  const userId = await requireUserId();
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });

  return (
    <div className="mx-auto max-w-2xl px-6 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Paramètres</h1>

      <div className="mb-6 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5">
        <div>
          <p className="text-sm text-gray-500">Votre plan actuel</p>
          <p className="text-lg font-semibold text-gray-900">
            {user.plan === "PRO" ? "Pro" : "Gratuit"}
          </p>
        </div>
        {user.plan === "FREE" ? (
          <Link
            href="/dashboard/upgrade"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Passer en Pro
          </Link>
        ) : (
          <form action="/api/stripe/portal" method="POST">
            <button className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Gérer mon abonnement
            </button>
          </form>
        )}
      </div>

      <form action={updateSettings} className="space-y-5 rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-gray-900">
          Informations de votre entreprise (affichées sur vos documents)
        </h2>

        <LogoUpload initialUrl={user.companyLogoUrl} />

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Nom de l&apos;entreprise
          </label>
          <input
            name="companyName"
            defaultValue={user.companyName || ""}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Adresse</label>
          <input
            name="companyAddress"
            defaultValue={user.companyAddress || ""}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Email professionnel
            </label>
            <input
              name="companyEmail"
              type="email"
              defaultValue={user.companyEmail || ""}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Téléphone</label>
            <input
              name="companyPhone"
              defaultValue={user.companyPhone || ""}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Couleur de marque
          </label>
          <input
            name="brandColor"
            type="color"
            defaultValue={user.brandColor}
            className="h-10 w-20 rounded-md border border-gray-300"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Enregistrer
        </button>
      </form>
    </div>
  );
}
