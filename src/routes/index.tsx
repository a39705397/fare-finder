import { createFileRoute, Link } from "@tanstack/react-router";
import { BellRing, ChevronRight, Eye, Plane, Power } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flight Price Notifier — 機票降價通知" },
      { name: "description", content: "設定台北出發航線與目標價，當最低票價達標時立即收到 email 通知。" },
      { property: "og:title", content: "Flight Price Notifier — 機票降價通知" },
      { property: "og:description", content: "設定航線與目標價，機票降價就通知你。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <header className="relative z-10 border-b border-border/70">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3 font-semibold">
            <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground"><Plane className="size-4" /></span>
            <span className="hidden sm:inline">Flight Price Notifier</span>
            <span className="sm:hidden">FPN</span>
          </Link>
          <Button asChild size="sm"><Link to="/sign-in">Sign in / 登入</Link></Button>
        </div>
      </header>

      <section className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div className="relative z-10 animate-rise">
          <div className="mb-7 inline-flex items-center gap-2 border-l-2 border-primary pl-3 text-xs font-semibold uppercase text-primary">
            TPE fare monitoring
          </div>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.03] sm:text-6xl lg:text-7xl">
            Flight Price<br /><span className="text-primary">Notifier</span>
          </h1>
          <p className="mt-7 max-w-2xl text-2xl font-semibold leading-relaxed sm:text-3xl">
            設定航線與目標價，<br className="hidden sm:block" />機票降價就通知你
          </p>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            Set a route and a target price — we email you when the fare drops.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/sign-up">Start watching <ChevronRight className="size-4" /></Link></Button>
            <Button asChild size="lg" variant="secondary"><Link to="/sign-in">I have an account</Link></Button>
          </div>
        </div>

        <RouteVisual />
      </section>

      <section className="border-y border-border bg-card/45 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-xl">
            <p className="text-xs font-semibold uppercase text-primary">HOW IT WORKS</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">少做功課，多看世界。</h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
            <FeatureCard icon={<Eye className="size-5" />} number="01" title="盯緊熱門航線" subtitle="Always-on route watching">
              持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。
            </FeatureCard>
            <FeatureCard icon={<BellRing className="size-5" />} number="02" title="達標自動通知" subtitle="Target-price email alerts">
              低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。
            </FeatureCard>
            <FeatureCard icon={<Power className="size-5" />} number="03" title="隨時取消" subtitle="Cancel anytime">
              月訂閱制，不想用隨時停，沒有綁約。
            </FeatureCard>
          </div>
        </div>
      </section>

      <footer className="px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>© 2026 Flight Price Notifier</span>
          <Plane className="size-4" />
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, number, title, subtitle, children }: { icon: ReactNode; number: string; title: string; subtitle: string; children: ReactNode }) {
  return (
    <article className="group min-h-72 bg-card p-7 transition-colors hover:bg-accent/45 sm:p-8">
      <div className="flex items-center justify-between text-primary"><span className="flex size-10 items-center justify-center rounded-md bg-primary/10">{icon}</span><span className="text-xs font-semibold">{number}</span></div>
      <h3 className="mt-10 text-xl font-bold">{title}</h3>
      <p className="mt-1 text-sm font-medium text-primary">{subtitle}</p>
      <p className="mt-5 text-sm leading-7 text-muted-foreground">{children}</p>
    </article>
  );
}

function RouteVisual() {
  return (
    <div aria-label="Taipei routes to Tokyo and Seoul" className="relative mx-auto aspect-square w-full max-w-lg animate-rise [animation-delay:160ms]">
      <div className="absolute inset-[8%] rounded-full border border-border" />
      <div className="absolute inset-[22%] rounded-full border border-border/70" />
      <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full" role="img">
        <title>Flight routes from Taipei to Tokyo and Seoul</title>
        <path d="M250 305 Q 340 130 417 126" fill="none" stroke="var(--line)" strokeWidth="2" strokeDasharray="8 8" className="animate-route" />
        <path d="M250 305 Q 160 158 95 185" fill="none" stroke="var(--line)" strokeWidth="2" strokeDasharray="8 8" className="animate-route" />
      </svg>
      <MapPoint className="left-[45%] top-[57%]" code="TPE" label="Taipei" primary />
      <MapPoint className="right-[7%] top-[19%]" code="TYO" label="Tokyo" />
      <MapPoint className="left-[8%] top-[31%]" code="SEL" label="Seoul" />
      <div className="absolute bottom-[5%] right-[9%] border-l border-primary pl-4 text-right">
        <p className="text-3xl font-bold">24/7</p>
        <p className="text-xs text-muted-foreground">FARE WATCH</p>
      </div>
    </div>
  );
}

function MapPoint({ className, code, label, primary = false }: { className: string; code: string; label: string; primary?: boolean }) {
  return (
    <div className={`absolute ${className}`}>
      <span className={`block size-3 rounded-full ${primary ? "bg-primary shadow-[0_0_20px_var(--glow)]" : "border-2 border-primary bg-background"}`} />
      <div className="mt-2"><p className="text-sm font-bold">{code}</p><p className="text-xs text-muted-foreground">{label}</p></div>
    </div>
  );
}
