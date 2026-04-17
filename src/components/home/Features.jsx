import { motion } from "framer-motion";
import { fadeUp, Section, SectionHeader } from "../ui/SectionHeader";
import {
  BookOpen,
  BarChart3,
  ShieldCheck,
  Network,
  TrendingUp,
  Cpu,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Understand Before You Trade",
    desc: "Every strategy comes with a clear breakdown of how it works — the logic, the edge, the risk. No black boxes.",
  },
  {
    icon: BarChart3,
    title: "Transparent Performance",
    desc: "See real metrics like Sharpe ratio, drawdown, and trade count. No cherry-picked screenshots.",
  },
  {
    icon: ShieldCheck,
    title: "Built-In Risk Controls",
    desc: "Stop-loss, position limits, and circuit breakers are standard — not an afterthought. Your capital stays protected.",
  },
  {
    icon: Network,
    title: "Works With Your Exchange",
    desc: "Connect Binance, Bybit, OKX, or Kraken through secure API. We never ask for withdrawal permissions.",
  },
];

export const Features = () => (
  <Section id="features">
    <SectionHeader
      eyebrow="Why CyrionTrade"
      title="Built for traders who want to learn, not just copy."
      desc="We believe you trade better when you understand what's running. Every tool here is designed around that idea."
    />

    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
    >
      {features.map((f) => (
        <motion.div
          key={f.title}
          variants={fadeUp}
          className="group relative glass rounded-2xl p-6 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
        >
          <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-[0.06] rounded-2xl transition-opacity" />
          <div className="relative">
            <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 grid place-items-center mb-5">
              <f.icon className="w-5 h-5 text-primary-glow" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </Section>
);
