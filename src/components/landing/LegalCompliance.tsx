import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ShieldCheck, FileText, Scale, Building } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "SEC Registered", desc: "Fully registered with the U.S. Securities and Exchange Commission." },
  { icon: FileText, title: "Reg D & Reg A+", desc: "Offerings structured under SEC Regulation D (506c) and Regulation A+." },
  { icon: Scale, title: "Legal Oversight", desc: "Independent legal counsel reviews every property offering." },
  { icon: Building, title: "FDIC Partners", desc: "Investor funds held with FDIC-insured banking partners." },
];

export default function LegalCompliance() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="section-padding-lg bg-card border-y border-border">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Compliance & Trust</p>
        <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
          Regulated & <span className="italic text-gold-gradient">Transparent</span>
        </h2>
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.6 }}
            className="text-center p-6"
          >
            <item.icon className="w-10 h-10 text-primary mx-auto mb-4" strokeWidth={1} />
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
