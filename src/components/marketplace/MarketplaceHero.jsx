import { Search, ShieldCheck, SlidersHorizontal } from "lucide-react";

export const MarketplaceHero = ({ strategyCount }) => (
  <section className="relative pt-36 md:pt-40 pb-12 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
    <div className="absolute inset-0 grid-bg pointer-events-none" />
    <div className="container max-w-7xl relative mx-auto px-4">
      <div className="max-w-3xl">
        <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Marketplace</span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mt-3">
          Explore strategies.
          <br />
          <span className="text-gradient-primary">Understand the logic.</span>
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Browse {strategyCount} strategies with full performance data. Filter by risk level,
          trading pair, and category — then dig into how each one actually works before subscribing.
        </p>
      </div>

      {/* Compact info strip */}
      <div className="mt-8 flex flex-wrap gap-4 text-sm text-muted-foreground">
        {[
          { icon: Search, text: "Filter by risk, pair & category" },
          { icon: ShieldCheck, text: "Read-only API — no withdrawal access" },
          { icon: SlidersHorizontal, text: "Full metrics on every strategy" },
        ].map((s) => (
          <div key={s.text} className="flex items-center gap-2">
            <s.icon className="w-4 h-4 text-primary/70" />
            <span>{s.text}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
