import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/session";
import { getCmsState } from "@/lib/cms/store";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

async function AdminDashboardLoader() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    redirect("/admin/login");
  }

  const cms = await getCmsState();
  return (
    <AdminDashboardClient
      initialState={cms}
      ownerEmail={session.email || "owner@eleve-bhuj.local"}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <AdminDashboardLoader />
    </Suspense>
  );
}
