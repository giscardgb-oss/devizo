import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth-helpers";
import { computeTotals } from "@/lib/invoice-calc";
import { DOC_TYPE_LABELS, formatDate, formatMoney } from "@/lib/utils";
import { updateDocumentStatus, deleteDocument } from "@/lib/actions/documents";
import { StatusSelect } from "@/components/status-select";

export default async function DocumentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const userId = await requireUserId();
  const { id } = await params;

  const doc = await prisma.document.findFirst({
    where: { id, userId },
    include: { client: true, items: { orderBy: { position: "asc" } }, user: true },
  });

  if (!doc) notFound();

  const { subtotal, taxAmount, total } = computeTotals(doc.items, doc.taxRate);

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-900">
          {DOC_TYPE_LABELS[doc.type]} {doc.number}
        </h1>
        <div className="flex items-center gap-2">
          <StatusSelect documentId={doc.id} status={doc.status} action={updateDocumentStatus} />
          <a
            href={`/api/documents/${doc.id}/pdf`}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Télécharger le PDF
          </a>
          <form action={deleteDocument}>
            <input type="hidden" name="id" value={doc.id} />
            <button className="rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
              Supprimer
            </button>
          </form>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-8">
        <div className="mb-6 flex justify-between">
          <div>
            <p className="font-semibold text-gray-900">{doc.user.companyName || doc.user.name}</p>
            {doc.user.companyAddress && (
              <p className="text-sm text-gray-500">{doc.user.companyAddress}</p>
            )}
            {doc.user.companyEmail && (
              <p className="text-sm text-gray-500">{doc.user.companyEmail}</p>
            )}
          </div>
          <div className="text-right text-sm text-gray-500">
            <p>Émis le {formatDate(doc.issueDate)}</p>
            {doc.dueDate && <p>Échéance : {formatDate(doc.dueDate)}</p>}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-xs uppercase text-gray-400">Facturé à</p>
          <p className="font-medium text-gray-900">{doc.client.name}</p>
          {doc.client.address && <p className="text-sm text-gray-500">{doc.client.address}</p>}
          {doc.client.email && <p className="text-sm text-gray-500">{doc.client.email}</p>}
        </div>

        <table className="mb-6 w-full text-left text-sm">
          <thead className="border-b border-gray-200 text-xs uppercase text-gray-400">
            <tr>
              <th className="py-2">Description</th>
              <th className="py-2 text-right">Qté</th>
              <th className="py-2 text-right">Prix unitaire</th>
              <th className="py-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {doc.items.map((item) => (
              <tr key={item.id}>
                <td className="py-2">{item.description}</td>
                <td className="py-2 text-right">{item.quantity}</td>
                <td className="py-2 text-right">{formatMoney(item.unitPrice, doc.currency)}</td>
                <td className="py-2 text-right">
                  {formatMoney(item.quantity * item.unitPrice, doc.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="ml-auto w-56 space-y-1 text-sm">
          <div className="flex justify-between text-gray-500">
            <span>Sous-total</span>
            <span>{formatMoney(subtotal, doc.currency)}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>TVA ({doc.taxRate}%)</span>
            <span>{formatMoney(taxAmount, doc.currency)}</span>
          </div>
          <div className="flex justify-between border-t border-gray-200 pt-1 text-base font-semibold text-gray-900">
            <span>Total</span>
            <span>{formatMoney(total, doc.currency)}</span>
          </div>
        </div>

        {doc.notes && (
          <div className="mt-6 border-t border-gray-100 pt-4 text-sm text-gray-600">
            <p className="mb-1 text-xs uppercase text-gray-400">Notes</p>
            {doc.notes}
          </div>
        )}
        {doc.terms && (
          <div className="mt-4 text-xs text-gray-400">{doc.terms}</div>
        )}
      </div>
    </div>
  );
}
