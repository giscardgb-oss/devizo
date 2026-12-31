import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth-helpers";
import {
  DOC_STATUS_LABELS,
  DOC_TYPE_LABELS,
  FREE_PLAN_MONTHLY_LIMIT,
  formatDate,
  formatMoney,
} from "@/lib/utils";
import { computeTotals } from "@/lib/invoice-calc";

export default async function DashboardPage() {
  const userId = await requireUserId();
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });

  const documents = await prisma.document.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { client: true, items: true },
  });

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);
  const countThisMonth = documents.filter((d) => d.createdAt >= startOfMonth).length;

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Documents</h1>
        <div className="flex gap-2">
          <Link
            href="/dashboard/documents/new?type=DEVIS"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Nouveau devis
          </Link>
          <Link
            href="/dashboard/documents/new?type=FACTURE"
            className="rounded-md border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
          >
            + Nouvelle facture
          </Link>
        </div>
      </div>

      {user.plan === "FREE" && (
        <div className="mb-6 flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <span>
            Plan gratuit : {countThisMonth}/{FREE_PLAN_MONTHLY_LIMIT} documents ce mois-ci.
          </span>
          <Link href="/dashboard/upgrade" className="font-medium underline">
            Passer en Pro
          </Link>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3">Numéro</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {documents.map((doc) => {
              const { total } = computeTotals(doc.items, doc.taxRate);
              return (
                <tr key={doc.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <Link
                      href={`/dashboard/documents/${doc.id}`}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      {doc.number}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{DOC_TYPE_LABELS[doc.type]}</td>
                  <td className="px-4 py-3 text-gray-600">{doc.client.name}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
                      {DOC_STATUS_LABELS[doc.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(doc.issueDate)}</td>
                  <td className="px-4 py-3 text-right font-medium text-gray-900">
                    {formatMoney(total, doc.currency)}
                  </td>
                </tr>
              );
            })}
            {documents.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-400">
                  Aucun document pour le moment. Créez votre premier devis !
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
