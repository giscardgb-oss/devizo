import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth-helpers";
import { createDocument } from "@/lib/actions/documents";
import { NewDocumentForm } from "@/components/new-document-form";

export default async function NewDocumentPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const userId = await requireUserId();
  const { type } = await searchParams;
  const clients = await prisma.client.findMany({
    where: { userId },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });

  const defaultType =
    type === "FACTURE" || type === "CONTRAT" ? type : "DEVIS";

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-gray-900">
        Nouveau document
      </h1>
      <NewDocumentForm clients={clients} action={createDocument} defaultType={defaultType} />
    </div>
  );
}
