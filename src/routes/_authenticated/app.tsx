import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { BellRing, LogOut, Plane, Route as RouteIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/app")({
  head: () => ({
    meta: [
      { title: "Dashboard — Flight Price Notifier" },
      { name: "description", content: "Your Flight Price Notifier dashboard." },
      { property: "og:title", content: "Dashboard — Flight Price Notifier" },
      { property: "og:description", content: "Manage your future flight-price alerts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AppPage,
});

function AppPage() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/sign-in", replace: true });
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
          <LinkBrand />
          <Button variant="secondary" size="sm" onClick={handleSignOut}>
            <LogOut className="size-4" /> Sign Out
          </Button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
        <p className="text-sm font-semibold text-primary">DASHBOARD</p>
        <h1 className="mt-3 break-words text-3xl font-bold sm:text-5xl">Hi {user.email}</h1>

        <section className="mt-10 grid gap-6 border-t border-border py-10 lg:grid-cols-[1fr_0.55fr]">
          <div className="max-w-2xl animate-rise">
            <div className="mb-6 flex size-12 items-center justify-center rounded-md bg-accent text-primary">
              <BellRing className="size-6" />
            </div>
            <h2 className="text-2xl font-semibold leading-snug sm:text-3xl">你的航線追蹤儀表板即將上線</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              下一個里程碑會加上訂閱航線的功能。
            </p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Your dashboard is coming soon. Route-subscription will be added in the next milestone.
            </p>
          </div>

          <div className="flex min-h-56 items-center justify-center rounded-lg border border-dashed border-primary/40 bg-card/60">
            <div className="text-center text-muted-foreground">
              <RouteIcon className="mx-auto mb-3 size-7 text-primary" />
              <span className="text-sm">TPE → your next destination</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function LinkBrand() {
  return (
    <a href="/" className="flex items-center gap-3 font-semibold text-foreground">
      <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground"><Plane className="size-4" /></span>
      <span className="hidden sm:inline">Flight Price Notifier</span>
    </a>
  );
}