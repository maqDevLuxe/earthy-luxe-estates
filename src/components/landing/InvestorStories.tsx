import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Star } from "lucide-react";

const stories = [
  { name: "Alexandra Chen", role: "Tech Executive", quote: "Aurum Estates gave me access to properties I never thought I could invest in. My portfolio has grown 34% in two years.", initials: "AC" },
  { name: "Marcus Wellington", role: "Retired Surgeon", quote: "The quarterly dividends have become a reliable income stream. The platform's transparency is unmatched.", initials: "MW" },
  { name: "Sofia Rossi", role: "Private Banker", quote: "I've vetted dozens of platforms. Aurum's due diligence process and legal compliance are truly institutional-grade.", initials: "SR" },
];

export default function InvestorStories() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="section-padding-lg">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Testimonials</p>
        <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
          Investor <span className="italic text-gold-gradient">Success Stories</span>
        </h2>
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {stories.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            className="p-8 rounded-sm border border-border bg-card"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} size={14} className="fill-primary text-primary" />
              ))}
            </div>
            <p className="font-body text-sm text-foreground leading-relaxed mb-6 italic">"{s.quote}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <span className="font-display text-sm font-semibold text-primary">{s.initials}</span>
              </div>
              <div>
                <p className="font-body text-sm font-medium text-foreground">{s.name}</p>
                <p className="font-body text-[10px] text-muted-foreground">{s.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
