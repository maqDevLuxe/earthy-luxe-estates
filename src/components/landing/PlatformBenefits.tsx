import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Shield, TrendingUp, Globe, Lock } from "lucide-react";

const benefits = [
  { icon: Shield, title: "SEC-Regulated", desc: "All offerings comply with SEC Regulation D & Regulation A+ requirements." },
  { icon: TrendingUp, title: "Premium Returns", desc: "Target 12-18% annual returns through appreciation and quarterly dividends." },
  { icon: Globe, title: "Global Access", desc: "Invest in luxury properties across 30+ countries from a single platform." },
  { icon: Lock, title: "Bank-Grade Security", desc: "256-bit encryption with multi-factor authentication and insured deposits." },
];

export default function PlatformBenefits() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="section-padding-lg">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Why Aurum Estates</p>
        <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
          Built on <span className="italic text-gold-gradient">Trust</span> & Transparency
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            className="group p-8 rounded-sm border border-border hover:border-primary/30 transition-all duration-500 bg-card"
          >
            <b.icon className="w-8 h-8 text-primary mb-6 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.2} />
            <h3 className="font-display text-xl font-semibold text-foreground mb-3">{b.title}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
