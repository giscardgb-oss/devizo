"use client";

import { useMemo, useState } from "react";
import { computeTotals } from "@/lib/invoice-calc";
import { formatMoney } from "@/lib/utils";

type ClientOption = { id: string; name: string };

export function NewDocumentForm({
  clients,
  action,
  defaultType,
}: {
  clients: ClientOption[];
  action: (formData: FormData) => void;
  defaultType: "DEVIS" | "FACTURE" | "CONTRAT";
}) {
  const [rows, setRows] = useState([{ description: "", quantity: "1", unitPrice: "0" }]);
  const [taxRate, setTaxRate] = useState("0");
  const [currency, setCurrency] = useState("EUR");

  const totals = useMemo(() => {
    const items = rows.map((r) => ({
      quantity: parseFloat(r.quantity) || 0,
      unitPrice: parseFloat(r.unitPrice) || 0,
    }));
    return computeTotals(items, parseFloat(taxRate) || 0);
  }, [rows, taxRate]);

  function updateRow(i: number, field: "description" | "quantity" | "unitPrice", value: string) {
    setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, [field]: value } : r)));
  }

  function addRow() {
    setRows((prev) => [...prev, { description: "", quantity: "1", unitPrice: "0" }]);
  }

  function removeRow(i: number) {
    setRows((prev) => prev.filter((_, idx) => idx !== i));
  }

  if (clients.length === 0) {
    return (
      <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Ajoutez d&apos;abord un client avant de créer un document.
      </p>
    );
  }

  return (
    <form action={action} className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
          <select
            name="type"
            defaultValue={defaultType}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="DEVIS">Devis</option>
            <option value="FACTURE">Facture</option>
            <option value="CONTRAT">Contrat</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Client</label>
          <select
            name="clientId"
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Échéance
          </label>
          <input
            type="date"
            name="dueDate"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <h3 className="mb-3 text-sm font-semibold text-gray-900">Lignes</h3>
        <div className="space-y-2">
          {rows.map((row, i) => (
            <div key={i} className="flex gap-2">
              <input
                name="item_description"
                value={row.description}
                onChange={(e) => updateRow(i, "description", e.target.value)}
                placeholder="Description de la prestation"
                className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
              <input
                name="item_quantity"
                type="number"
                step="0.01"
                value={row.quantity}
                onChange={(e) => updateRow(i, "quantity", e.target.value)}
                placeholder="Qté"
                className="w-20 rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
              <input
                name="item_unitPrice"
                type="number"
                step="0.01"
                value={row.unitPrice}
                onChange={(e) => updateRow(i, "unitPrice", e.target.value)}
                placeholder="Prix unitaire"
                className="w-28 rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => removeRow(i)}
                className="px-2 text-sm text-gray-400 hover:text-red-600"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addRow}
          className="mt-3 text-sm font-medium text-blue-600 hover:underline"
        >
          + Ajouter une ligne
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            TVA (%)
          </label>
          <input
            name="taxRate"
            type="number"
            step="0.01"
            value={taxRate}
            onChange={(e) => setTaxRate(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Devise</label>
          <select
            name="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="EUR">EUR (€)</option>
            <option value="XOF">XOF (FCFA)</option>
            <option value="USD">USD ($)</option>
          </select>
        </div>
        <div className="flex flex-col justify-end text-right">
          <p className="text-xs text-gray-500">
            Sous-total : {formatMoney(totals.subtotal, currency)}
          </p>
          <p className="text-xs text-gray-500">
            TVA : {formatMoney(totals.taxAmount, currency)}
          </p>
          <p className="text-base font-semibold text-gray-900">
            Total : {formatMoney(totals.total, currency)}
          </p>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Notes</label>
        <textarea
          name="notes"
          rows={2}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Conditions / mentions légales
        </label>
        <textarea
          name="terms"
          rows={2}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
      >
        Créer le document
      </button>
    </form>
  );
}
