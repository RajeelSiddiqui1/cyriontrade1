import { Check, X } from "lucide-react";
import { compare } from "@/data/pricingData";

export const PricingCompare = () => (
  <section className="py-16 bg-card/30 border-y border-border/60">
    <div className="container max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Compare</span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mt-3">Every feature, side by side.</h2>
      </div>

      <div className="surface overflow-hidden">
        <div className="grid grid-cols-4 px-6 py-5 border-b border-border/60 sticky top-20 glass-strong z-10">
          <div className="text-sm font-semibold text-muted-foreground">Features</div>
          <div className="text-sm font-semibold text-center">Starter</div>
          <div className="text-sm font-semibold text-center text-primary">Pro</div>
          <div className="text-sm font-semibold text-center">Enterprise</div>
        </div>

        {compare.map((group) => (
          <div key={group.group}>
            <div className="px-6 py-3 bg-secondary/40 text-xs uppercase tracking-wider font-semibold text-muted-foreground">
              {group.group}
            </div>
            {group.rows.map((row, i) => (
              <div key={i} className="grid grid-cols-4 px-6 py-4 border-b border-border/40 text-sm items-center hover:bg-secondary/20 transition-colors">
                <div className="text-foreground/90 font-medium">{row[0]}</div>
                {row.slice(1).map((cell, j) => (
                  <div key={j} className="text-center">
                    {typeof cell === "boolean" ? (
                      cell ? <Check className="w-5 h-5 text-primary mx-auto" /> : <X className="w-4 h-4 text-muted-foreground/40 mx-auto" />
                    ) : (
                      <span className="text-sm font-medium tabular-nums">{cell}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);
