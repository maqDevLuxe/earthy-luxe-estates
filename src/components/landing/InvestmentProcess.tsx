import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { UserPlus, Search, CreditCard, BarChart3 } from "lucide-react";

const steps = [
  { icon: UserPlus, num: "01", title: "Create Account", desc: "Complete KYC verification in under 5 minutes with our streamlined onboarding." },
  { icon: Search, num: "02", title: "Browse Properties", desc: "Explore curated luxury properties vetted by our team of real estate experts." },
  { icon: CreditCard, num: "03", title: "Invest", desc: "Invest from $1,000. Choose your allocation and complete the transaction securely." },
  { icon: BarChart3, num: "04", title: "Earn Returns", desc: "Receive quarterly dividends and benefit from long-term property appreciation." },
];

export default function InvestmentProcess() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="how-it-works" className="section-padding-lg bg-card border-y border-border">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Simple Process</p>
        <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
          Four Steps to <span className="italic text-gold-gradient">Wealth</span>
        </h2>
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            className="text-center relative"
          >
            <span className="font-display text-6xl font-light text-primary/10">{s.num}</span>
            <s.icon className="w-8 h-8 text-primary mx-auto mb-4 -mt-4" strokeWidth={1.2} />
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
