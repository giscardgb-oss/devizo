"use client";

export function StatusSelect({
  documentId,
  status,
  action,
}: {
  documentId: string;
  status: string;
  action: (formData: FormData) => void;
}) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={documentId} />
      <select
        name="status"
        defaultValue={status}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
      >
        <option value="DRAFT">Brouillon</option>
        <option value="SENT">Envoyé</option>
        <option value="PAID">Payé</option>
        <option value="OVERDUE">En retard</option>
        <option value="CANCELLED">Annulé</option>
      </select>
    </form>
  );
}
