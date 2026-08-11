import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { AppShell } from "@/components/layout/AppShell";
import { useCurrentUser } from "@/hooks/useCurrentUser";

const ADMIN_NAV = [
  { to: "/admin", label: "Dashboard" },
  { to: "/admin/exams", label: "Exams" },
  { to: "/admin/students", label: "Students" },
];

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async ({ context }) => {
    if (context.user.role !== "ADMIN") {
      throw redirect({
        to: "/student",
      });
    }
  },

  component: AdminLayout,
});

function AdminLayout() {
  const { data, isLoading, isError } = useCurrentUser();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-sm text-muted-foreground">
          Loading...
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-sm text-muted-foreground">
          Authentication failed. Please sign in again.
        </div>
      </div>
    );
  }

  return (
    <AppShell
      role="Administrator"
      name={data.name}
      nav={ADMIN_NAV}
    >
      <Outlet />
    </AppShell>
  );
}