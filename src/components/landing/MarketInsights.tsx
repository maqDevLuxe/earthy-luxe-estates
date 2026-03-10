import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight } from "lucide-react";

const insights = [
  { tag: "Market Report", title: "Global Luxury Real Estate Outlook 2026", desc: "Our annual analysis of luxury property markets across 40+ major cities.", date: "Mar 2026" },
  { tag: "Investment Guide", title: "Why Fractional Ownership Is the Future", desc: "How technology is democratizing access to premium real estate.", date: "Feb 2026" },
  { tag: "Tax Strategy", title: "Real Estate Tax Benefits for Investors", desc: "Understanding depreciation, 1031 exchanges, and passive income.", date: "Jan 2026" },
];

export default function MarketInsights() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="insights" className="section-padding-lg">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Knowledge Center</p>
        <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
          Market <span className="italic text-gold-gradient">Insights</span>
        </h2>
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((item, i) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            className="group p-8 rounded-sm border border-border bg-card hover:border-primary/30 transition-all duration-500 cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-body text-[10px] tracking-widest uppercase text-primary">{item.tag}</span>
              <span className="font-body text-[10px] text-muted-foreground">{item.date}</span>
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
              {item.title}
            </h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{item.desc}</p>
            <span className="inline-flex items-center gap-1 font-body text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Read More <ArrowRight size={12} />
            </span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
