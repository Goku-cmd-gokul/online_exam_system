import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { AppShell } from "@/components/layout/AppShell";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { getStoredUser } from "@/lib/auth";

const STUDENT_NAV = [{ to: "/student", label: "My exams" }];

export const Route = createFileRoute("/_authenticated/student")({
  beforeLoad: async () => {
    const user = getStoredUser();

    if (!user) {
      throw redirect({ to: "/" });
    }

    if (user.role !== "STUDENT") {
      throw redirect({ to: "/admin" });
    }

    return { user };
  },

  component: StudentLayout,
});

function StudentLayout() {
  const { data } = useCurrentUser();

  return (
    <AppShell
      role="Student"
      name={data?.name ?? "Student"}
      nav={STUDENT_NAV}
    >
      <Outlet />
    </AppShell>
  );
}