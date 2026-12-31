export type Item = { quantity: number; unitPrice: number };

export function computeTotals(items: Item[], taxRate: number) {
  const subtotal = items.reduce((sum, it) => sum + it.quantity * it.unitPrice, 0);
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;
  return { subtotal, taxAmount, total };
}

export function docPrefix(type: "DEVIS" | "FACTURE" | "CONTRAT") {
  return type === "DEVIS" ? "DEV" : type === "FACTURE" ? "FAC" : "CON";
}
