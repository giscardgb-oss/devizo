"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="mt-2 text-xs font-medium text-gray-500 hover:text-red-600"
    >
      Se déconnecter
    </button>
  );
}
