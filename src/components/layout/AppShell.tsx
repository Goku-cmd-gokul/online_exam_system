import { Link, useNavigate } from "@tanstack/react-router";
import { GraduationCap, LogOut } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

type NavItem = {
  to: string;
  label: string;
};

export function AppShell({
  role,
  name,
  nav,
  children,
}: {
  role: string;
  name: string;
  nav: NavItem[];
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function handleSignOut() {
    // Remove JWT authentication
    localStorage.removeItem("examhub_token");

    // Clear React Query cache
    queryClient.clear();

    // Return to login page
    navigate({
      to: "/",
      replace: true,
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="surface-panel">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-5 py-4">
          <div className="flex items-center gap-2 font-display text-lg font-semibold">
            <GraduationCap className="size-6 text-accent" />
            ExamHub
          </div>

          <nav className="flex flex-1 flex-wrap items-center gap-1 text-sm">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeProps={{
                  className: "bg-primary-foreground/15 font-semibold",
                }}
                className="rounded-md px-3 py-1.5 opacity-90 transition-colors hover:bg-primary-foreground/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 text-sm">
            <div className="text-right leading-tight">
              <div className="font-medium">{name}</div>
              <div className="text-xs uppercase tracking-wide text-accent">
                {role}
              </div>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleSignOut}
            >
              <LogOut className="size-4" />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        {children}
      </main>
    </div>
  );
}