import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2, Zap, Shield, Globe, ArrowRight } from "lucide-react";

const About = () => {
  return (
    <>
      {/* Hero Header */}
      <section id="about" className="pt-36 md:pt-48 pb-16 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero pointer-events-none opacity-40" />

        <div className="container max-w-4xl mx-auto px-4 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-transparent bg-clip-text bg-gradient-primary">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-6 max-w-3xl mx-auto leading-tight">
              We think trading should be
              <br className="hidden md:block" />
              <span className="text-gradient-primary">understood, not just automated.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              CyrionTrade started as a side project between a few traders and developers who were
              tired of black-box bots. We wanted something transparent — where you actually learn
              what's happening with your money.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 relative">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                How we think about trading.
              </h2>
              <div className="w-12 h-1.5 rounded-full bg-gradient-primary" />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Most platforms hand you a strategy and say "trust us." We don't do that.
                  Every strategy on CyrionTrade shows exactly how it works — the entry conditions,
                  the risk rules, the historical performance. No mystery.
                </p>
                <p>
                  We built this for people who want to understand why a trade happens, not just
                  that it happened. Whether you're learning algo trading or already experienced,
                  the goal is the same: make informed decisions.
                </p>
                <p className="font-medium text-foreground">
                  That's what separates us from every other bot marketplace.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl glass-strong border border-border/50 p-8 flex flex-col justify-center overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-[250px] h-[250px] bg-primary/15 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <MagicCard icon={<Code2 />} title="Open Logic" desc="Strategy logic you can actually study and understand." />
                <MagicCard icon={<Zap />} title="Fast Execution" desc="Trades execute in milliseconds when conditions are met." />
                <MagicCard icon={<Globe />} title="Multi-Exchange" desc="Binance, Bybit, OKX, Kraken — your choice." />
                <MagicCard icon={<Shield />} title="Capital Safety" desc="Read-only API. We never touch your withdrawal keys." />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/30 pointer-events-none" />
        <div className="container max-w-4xl mx-auto px-4 relative z-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What we believe.</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Transparency first",
                desc: "You should know exactly what any strategy does before you put real money behind it.",
              },
              {
                title: "Education over hype",
                desc: "We'd rather you understand one strategy deeply than blindly follow ten.",
              },
              {
                title: "Your capital, your control",
                desc: "We connect to your exchange with limited permissions. Your money stays with you.",
              },
            ].map((b) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-7"
              >
                <h3 className="text-lg font-semibold mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

   
    </>
  );
};

const MagicCard = ({ icon, title, desc }) => (
  <div className="glass p-5 rounded-2xl hover:bg-secondary/40 transition-colors">
    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary grid place-items-center mb-4">
      {icon}
    </div>
    <h4 className="font-semibold text-foreground mb-1">{title}</h4>
    <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
  </div>
);

export default About;
