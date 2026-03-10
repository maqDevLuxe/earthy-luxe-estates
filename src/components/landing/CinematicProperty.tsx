import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import cinematicImg from "@/assets/cinematic-property.jpg";

export default function CinematicProperty() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={containerRef} className="relative h-[70vh] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        <img src={cinematicImg} alt="Luxury resort compound" className="w-full h-[120%] object-cover" />
        <div className="absolute inset-0 bg-background/50" />
      </motion.div>
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Exclusive Access</p>
        <h2 className="font-display text-4xl md:text-6xl font-light text-foreground max-w-4xl">
          Properties Curated for the <span className="italic text-gold-gradient">Discerning Investor</span>
        </h2>
      </div>
    </section>
  );
}
