import { motion } from "framer-motion";
import { Check, Lock, ShieldCheck, Activity, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { plans } from "@/data/pricingData";

export const PricingPlans = ({ yearly }) => (
  <section className="pb-16">
    <div className="container max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {plans.map((p) => {
          const price = yearly ? p.yearly : p.monthly;
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={cn(
                "relative rounded-2xl p-7 flex flex-col transition-all duration-500",
                p.popular ? "glass-strong border-primary/40 shadow-elevated" : "surface",
              )}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow-glow">
                  Most popular
                </div>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-bold tabular-nums">${price}</span>
                <span className="text-muted-foreground text-sm">/month</span>
              </div>
              {yearly && (
                <div className="text-xs text-success mt-1 font-medium">Billed ${price * 12} yearly</div>
              )}
              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
              <button className={cn(
                "mt-7 w-full",
                p.popular ? "btn-primary" : "btn-secondary"
              )}>
                {p.cta}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Trust strip */}
      <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" /> Read-only API keys</span>
        <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> No withdrawal access</span>
        <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5" /> Cancel anytime</span>
        <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> 14-day refund window</span>
      </div>
    </div>
  </section>
);
