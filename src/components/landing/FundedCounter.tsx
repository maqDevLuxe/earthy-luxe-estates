import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useEffect } from "react";

function AnimatedNumber({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => `${prefix}${Math.round(v).toLocaleString()}${suffix}`);
  const { ref, isVisible } = useScrollAnimation();

  useEffect(() => {
    if (isVisible) {
      animate(count, value, { duration: 2, ease: "easeOut" });
    }
  }, [isVisible, value, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
    </span>
  );
}

const counters = [
  { value: 127, suffix: "", label: "Properties Funded", prefix: "" },
  { value: 340, suffix: "M", label: "Total Capital Deployed", prefix: "$" },
  { value: 12000, suffix: "+", label: "Global Investors", prefix: "" },
  { value: 98, suffix: "%", label: "Investor Satisfaction", prefix: "" },
];

export default function FundedCounter() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="section-padding-lg bg-card border-y border-border">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {counters.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="text-center"
          >
            <p className="font-display text-4xl md:text-5xl font-semibold text-primary">
              <AnimatedNumber value={c.value} suffix={c.suffix} prefix={c.prefix} />
            </p>
            <p className="mt-2 font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{c.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
