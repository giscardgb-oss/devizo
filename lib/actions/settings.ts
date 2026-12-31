"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth-helpers";

export async function updateSettings(formData: FormData) {
  const userId = await requireUserId();

  const companyName = String(formData.get("companyName") || "").trim();
  const companyAddress = String(formData.get("companyAddress") || "").trim();
  const companyEmail = String(formData.get("companyEmail") || "").trim();
  const companyPhone = String(formData.get("companyPhone") || "").trim();
  const brandColor = String(formData.get("brandColor") || "#2563eb").trim();
  const companyLogoUrl = String(formData.get("companyLogoUrl") || "").trim();

  await prisma.user.update({
    where: { id: userId },
    data: {
      companyName: companyName || null,
      companyAddress: companyAddress || null,
      companyEmail: companyEmail || null,
      companyPhone: companyPhone || null,
      brandColor: brandColor || "#2563eb",
      ...(companyLogoUrl ? { companyLogoUrl } : {}),
    },
  });

  revalidatePath("/dashboard/settings");
}
