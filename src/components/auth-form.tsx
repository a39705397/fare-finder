import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LoaderCircle, Plane } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

type AuthFormProps = { mode: "sign-in" | "sign-up" };

export function AuthForm({ mode }: AuthFormProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isSignIn = mode === "sign-in";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const result = isSignIn
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });

    if (result.error) {
      setError(result.error.message);
      setLoading(false);
      return;
    }

    await navigate({ to: "/app", replace: true });
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,var(--glow),transparent_32%)]" />
      <div className="relative w-full max-w-md animate-rise">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        <section className="rounded-lg border border-border bg-card p-6 shadow-2xl shadow-primary/5 sm:p-8">
          <div className="mb-8 flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Plane className="size-5" />
          </div>
          <p className="mb-2 text-xs font-semibold uppercase text-primary">Flight Price Notifier</p>
          <h1 className="text-3xl font-bold text-foreground">
            {isSignIn ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {isSignIn ? "登入並查看你的航線追蹤。" : "開始追蹤低於預算的機票。"}
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-foreground">
              Email
              <input
                className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <label className="block text-sm font-medium text-foreground">
              Password
              <input
                className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                type="password"
                autoComplete={isSignIn ? "current-password" : "new-password"}
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            {error ? <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p> : null}

            <Button className="w-full" size="lg" type="submit" disabled={loading}>
              {loading ? <LoaderCircle className="size-4 animate-spin" /> : null}
              {isSignIn ? "Sign in / 登入" : "Sign up / 註冊"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isSignIn ? "New here?" : "Already have an account?"}{" "}
            <Link to={isSignIn ? "/sign-up" : "/sign-in"} className="font-semibold text-primary hover:underline">
              {isSignIn ? "Create an account" : "Sign in"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}