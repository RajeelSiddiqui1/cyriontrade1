import { ArrowRight, Shield } from "lucide-react";
import { Section } from "../ui/SectionHeader";

export const CTA = () => (
  <Section>
    <div className="relative glass-strong rounded-3xl p-10 md:p-14 overflow-hidden text-center">
      <div className="absolute inset-0 bg-gradient-primary opacity-[0.06]" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative max-w-xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Ready to see what's possible?
        </h2>
        <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
          Browse strategies, study their logic, and decide for yourself.
          No pressure, no hidden fees.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="/" className="btn-primary group">
            Explore Strategies <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a href="/" className="btn-secondary">
            View Pricing
          </a>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Shield className="w-3.5 h-3.5" />
          <span>Read-only API keys · No withdrawal access · Cancel anytime</span>
        </div>
      </div>
    </div>
  </Section>
);
