import { useState } from "react";
import { Hero } from "../components/home/Hero";
import { Features } from "../components/home/Features";
import { HowItWorks } from "../components/home/HowItWorks";
import { CTA } from "../components/home/CTA";
import { StrategyCard } from "../components/marketplace/StrategyCard";
import About from "../components/about/About";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { PricingFAQ } from "@/components/pricing/PricingFAQ";
import { PricingCTA } from "@/components/pricing/PricingCTA";
import { strategies } from "@/data/marketplaceData";

const Home = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <Features />
      <HowItWorks />
      <CTA />

      <section id="strategies" className="pb-16">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold">Featured strategies</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Explore our top-performing strategies and see the metrics behind every decision.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {strategies.map((s, idx) => (
              <StrategyCard key={s.id} s={s} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      <section id="about">
        <About />
      </section>

      <section id="pricing">
        <PricingHero yearly={yearly} setYearly={setYearly} />
        <PricingPlans yearly={yearly} />
        {/* <PricingCTA /> */}
        <PricingFAQ />
      </section>
    </main>
  );
};

export default Home;
