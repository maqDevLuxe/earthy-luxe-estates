import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const metrics = [
  { year: "2020", roi: "11.4%", total: "$42M" },
  { year: "2021", roi: "16.8%", total: "$78M" },
  { year: "2022", roi: "13.2%", total: "$112M" },
  { year: "2023", roi: "15.6%", total: "$156M" },
  { year: "2024", roi: "14.2%", total: "$210M" },
  { year: "2025", roi: "17.1%", total: "$340M" },
];

export default function ROIMetrics() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="returns" className="section-padding-lg bg-card border-y border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Historical Performance</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            Consistent <span className="italic text-gold-gradient">Returns</span>
          </h2>
        </motion.div>

        {/* Bar chart visualization */}
        <div className="flex items-end justify-center gap-4 md:gap-8 h-64 mb-8">
          {metrics.map((m, i) => {
            const height = parseFloat(m.roi) * 4;
            return (
              <motion.div
                key={m.year}
                initial={{ height: 0, opacity: 0 }}
                animate={isVisible ? { height: `${height}%`, opacity: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.8, ease: "easeOut" }}
                className="group relative flex flex-col items-center"
              >
                <span className="font-body text-xs text-primary mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {m.roi}
                </span>
                <div
                  className="w-10 md:w-16 rounded-t-sm bg-gradient-to-t from-gold-dark to-primary group-hover:from-primary group-hover:to-gold-light transition-colors duration-500"
                  style={{ height: "100%" }}
                />
                <span className="mt-3 font-body text-xs text-muted-foreground">{m.year}</span>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-center font-body text-[10px] tracking-widest uppercase text-muted-foreground"
        >
          Past performance is not indicative of future results. All investments carry risk.
        </motion.p>
      </div>
    </section>
  );
}
