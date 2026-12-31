import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SignOutButton } from "@/components/sign-out-button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="flex w-56 flex-col border-r border-gray-200 bg-white">
        <Link href="/dashboard" className="px-5 py-5 text-xl font-bold text-blue-600">
          Devizo
        </Link>
        <nav className="flex flex-1 flex-col gap-1 px-3">
          <NavLink href="/dashboard">Documents</NavLink>
          <NavLink href="/dashboard/clients">Clients</NavLink>
          <NavLink href="/dashboard/settings">Paramètres</NavLink>
        </nav>
        <div className="border-t border-gray-200 px-5 py-4">
          <p className="truncate text-xs text-gray-500">{session.user.email}</p>
          <SignOutButton />
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
    >
      {children}
    </Link>
  );
}
