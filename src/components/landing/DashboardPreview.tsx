import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import dashboardImg from "@/assets/dashboard-preview.jpg";

export default function DashboardPreview() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="section-padding-lg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Investor Dashboard</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            Your Portfolio, <span className="italic text-gold-gradient">Simplified</span>
          </h2>
          <p className="mt-4 font-body text-base text-muted-foreground max-w-2xl mx-auto">
            Track performance, manage investments, and access detailed analytics — all in real time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
          className="relative rounded-sm overflow-hidden border border-border shadow-2xl shadow-primary/5"
        >
          <img src={dashboardImg} alt="Investor Dashboard Preview" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
