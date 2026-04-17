import { motion } from "framer-motion";

export const SectionHeader = ({ eyebrow, title, desc }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="max-w-2xl mx-auto text-center"
  >
    <span className="text-xs uppercase tracking-[0.2em] text-primary-glow font-semibold">{eyebrow}</span>
    <h2 className="text-h2 mt-3">{title}</h2>
    {desc && <p className="text-muted-foreground mt-4 text-lg leading-relaxed">{desc}</p>}
  </motion.div>
);

export const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`relative py-20 md:py-32 ${className}`}>
    <div className="container max-w-7xl mx-auto px-4">{children}</div>
  </section>
);

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};
