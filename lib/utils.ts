import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(amount: number, currency = "EUR") {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
  }).format(amount);
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(date));
}

export const DOC_TYPE_LABELS: Record<string, string> = {
  DEVIS: "Devis",
  FACTURE: "Facture",
  CONTRAT: "Contrat",
};

export const DOC_STATUS_LABELS: Record<string, string> = {
  DRAFT: "Brouillon",
  SENT: "Envoyé",
  PAID: "Payé",
  OVERDUE: "En retard",
  CANCELLED: "Annulé",
};

export const FREE_PLAN_MONTHLY_LIMIT = 3;
