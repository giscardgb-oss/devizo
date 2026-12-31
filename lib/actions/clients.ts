"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth-helpers";

export async function createClient(formData: FormData) {
  const userId = await requireUserId();

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const address = String(formData.get("address") || "").trim();
  const phone = String(formData.get("phone") || "").trim();

  if (!name) throw new Error("Le nom du client est requis");

  await prisma.client.create({
    data: {
      userId,
      name,
      email: email || null,
      address: address || null,
      phone: phone || null,
    },
  });

  revalidatePath("/dashboard/clients");
}

export async function deleteClient(formData: FormData) {
  const userId = await requireUserId();
  const id = String(formData.get("id") || "");
  if (!id) return;

  await prisma.client.deleteMany({ where: { id, userId } });
  revalidatePath("/dashboard/clients");
}
