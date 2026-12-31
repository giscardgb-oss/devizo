"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth-helpers";
import { docPrefix } from "@/lib/invoice-calc";
import { FREE_PLAN_MONTHLY_LIMIT } from "@/lib/utils";
import type { DocStatus, DocType } from "@prisma/client";

export async function createDocument(formData: FormData) {
  const userId = await requireUserId();

  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });

  const type = String(formData.get("type") || "DEVIS") as DocType;
  const clientId = String(formData.get("clientId") || "");
  const currency = String(formData.get("currency") || "EUR");
  const taxRate = parseFloat(String(formData.get("taxRate") || "0")) || 0;
  const notes = String(formData.get("notes") || "").trim();
  const terms = String(formData.get("terms") || "").trim();
  const dueDateRaw = String(formData.get("dueDate") || "");

  if (!clientId) throw new Error("Sélectionnez un client");

  if (user.plan === "FREE") {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const countThisMonth = await prisma.document.count({
      where: { userId, createdAt: { gte: startOfMonth } },
    });

    if (countThisMonth >= FREE_PLAN_MONTHLY_LIMIT) {
      redirect("/dashboard/upgrade?limit=1");
    }
  }

  const descriptions = formData.getAll("item_description").map(String);
  const quantities = formData.getAll("item_quantity").map(Number);
  const unitPrices = formData.getAll("item_unitPrice").map(Number);

  const items = descriptions
    .map((description, i) => ({
      description,
      quantity: quantities[i] || 0,
      unitPrice: unitPrices[i] || 0,
      position: i,
    }))
    .filter((it) => it.description.trim().length > 0);

  if (items.length === 0) throw new Error("Ajoutez au moins une ligne");

  const countOfType = await prisma.document.count({ where: { userId, type } });
  const number = `${docPrefix(type)}-${String(countOfType + 1).padStart(4, "0")}`;

  const doc = await prisma.document.create({
    data: {
      userId,
      clientId,
      type,
      number,
      currency,
      taxRate,
      notes: notes || null,
      terms: terms || null,
      dueDate: dueDateRaw ? new Date(dueDateRaw) : null,
      items: { create: items },
    },
  });

  revalidatePath("/dashboard");
  redirect(`/dashboard/documents/${doc.id}`);
}

export async function updateDocumentStatus(formData: FormData) {
  const userId = await requireUserId();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "") as DocStatus;
  if (!id || !status) return;

  await prisma.document.updateMany({
    where: { id, userId },
    data: { status },
  });

  revalidatePath(`/dashboard/documents/${id}`);
  revalidatePath("/dashboard");
}

export async function deleteDocument(formData: FormData) {
  const userId = await requireUserId();
  const id = String(formData.get("id") || "");
  if (!id) return;

  await prisma.document.deleteMany({ where: { id, userId } });
  revalidatePath("/dashboard");
  redirect("/dashboard");
}
