import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const mentions = [
  "Forbes", "Bloomberg", "The Wall Street Journal", "Financial Times", "CNBC", "Reuters"
];

export default function MediaMentions() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="section-padding border-b border-border">
      <motion.p
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-10"
      >
        As Featured In
      </motion.p>
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
        {mentions.map((name, i) => (
          <motion.span
            key={name}
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 0.4, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ opacity: 1 }}
            className="font-display text-xl md:text-2xl font-light text-foreground tracking-wide cursor-default transition-opacity"
          >
            {name}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
