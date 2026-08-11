import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { GraduationCap, Loader2, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { backendApi, getToken } from "@/lib/backend-api";

type LoginResponse = {
  user: {
    id: string;
    name: string;
    email: string;
    role: "ADMIN" | "STUDENT";
  };
  token: string;
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Sign in — ExamHub Online Examination System",
      },
      {
        name: "description",
        content:
          "Sign in to ExamHub to manage or take online examinations.",
      },
    ],
  }),
  component: LoginPage,
});

const credentialsSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const token = getToken();

    if (!token) return;

    const checkExistingLogin = async () => {
      try {
        const result = await backendApi.get<{
          user: LoginResponse["user"];
        }>("/auth/me");

        if (result.user.role === "ADMIN") {
          await navigate({
            to: "/admin",
            replace: true,
          });
        } else {
          await navigate({
            to: "/student",
            replace: true,
          });
        }
      } catch {
        localStorage.removeItem("exam_token");
        localStorage.removeItem("exam_user");
      }
    };

    void checkExistingLogin();
  }, [navigate]);

  const loginMutation = useMutation({
    mutationFn: async (): Promise<LoginResponse> => {
      const parsed = credentialsSchema.safeParse({
        email,
        password,
      });

      if (!parsed.success) {
        throw new Error(
          parsed.error.issues[0]?.message ||
            "Invalid email or password",
        );
      }

      return backendApi.post<LoginResponse>("/auth/login", {
        email: parsed.data.email,
        password: parsed.data.password,
      });
    },

    onSuccess: async (result) => {
      localStorage.setItem("exam_token", result.token);
      localStorage.setItem(
        "exam_user",
        JSON.stringify(result.user),
      );

      toast.success("Login successful");

      if (result.user.role === "ADMIN") {
        await navigate({
          to: "/admin",
          replace: true,
        });
      } else {
        await navigate({
          to: "/student",
          replace: true,
        });
      }
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="surface-panel hidden flex-col justify-between p-12 lg:flex">
        <div className="flex items-center gap-2 font-display text-xl font-semibold">
          <GraduationCap className="size-7 text-accent" />
          ExamHub
        </div>

        <div className="max-w-md">
          <h1 className="font-display text-4xl leading-tight font-semibold">
            Online examinations, managed end to end.
          </h1>

          <p className="mt-4 text-primary-foreground/80">
            Administrators build MCQ exams and review results.
            Students take timed exams that are scored
            automatically.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-accent" />
              Role-based access control
            </li>

            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-accent" />
              Secure JWT authentication
            </li>

            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-accent" />
              PostgreSQL database
            </li>
          </ul>
        </div>

        <p className="text-xs text-primary-foreground/60">
          PostgreSQL · Express · JWT · React
        </p>
      </section>

      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <h2 className="font-display text-2xl font-semibold">
            Sign in
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Sign in using your ExamHub account.
          </p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();

              if (!loginMutation.isPending) {
                loginMutation.mutate();
              }
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>

              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                maxLength={255}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="student@exam.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>

              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                maxLength={128}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="••••••••"
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending && (
                <Loader2 className="size-4 animate-spin" />
              )}

              {loginMutation.isPending
                ? "Signing in..."
                : "Sign in"}
            </Button>
          </form>

          <div className="mt-8 rounded-lg border border-border bg-card p-4 text-xs text-muted-foreground">
            <p className="font-medium text-foreground">
              Demo accounts
            </p>

            <p className="mt-2">
              Admin — admin@exam.com / Admin@123
            </p>

            <p>
              Student — student@exam.com / Student@123
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}