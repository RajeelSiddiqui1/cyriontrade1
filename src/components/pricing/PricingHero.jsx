import { cn } from "@/lib/utils";

export const PricingHero = ({ yearly, setYearly }) => (
  <section className="relative pt-36 md:pt-44 pb-12 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
    <div className="absolute inset-0 grid-bg pointer-events-none" />
    <div className="container max-w-7xl relative text-center mx-auto px-4">
      <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Pricing</span>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight mt-3">
        Straightforward pricing.{" "}
        <span className="text-gradient-primary">No hidden fees.</span>
      </h1>
      <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
        Pick a plan that matches how you trade. No performance fees — your profits stay yours.
      </p>

      {/* Billing toggle */}
      <div className="mt-8 inline-flex items-center gap-1 glass-strong p-1 rounded-xl text-sm shadow-md">
        <button
          onClick={() => setYearly(false)}
          className={cn(
            "px-4 py-2 rounded-lg font-medium transition-all",
            !yearly ? "bg-foreground text-background shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          Monthly
        </button>
        <button
          onClick={() => setYearly(true)}
          className={cn(
            "px-4 py-2 rounded-lg font-medium transition-all inline-flex items-center gap-2",
            yearly ? "bg-foreground text-background shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          Yearly
          <span className={cn(
            "text-[10px] px-1.5 py-0.5 rounded uppercase tracking-wider font-semibold",
            yearly ? "bg-background/20 text-background" : "bg-success/15 text-success",
          )}>
            Save 17%
          </span>
        </button>
      </div>
    </div>
  </section>
);
