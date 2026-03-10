import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { MapPin } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

const properties = [
  { img: property1, title: "Manhattan Sky Penthouse", location: "New York, USA", price: "$2,450,000", funded: 78, roi: "15.2%" },
  { img: property2, title: "Tuscan Heritage Villa", location: "Florence, Italy", price: "$1,850,000", funded: 92, roi: "12.8%" },
  { img: property3, title: "Pacific Edge Residence", location: "Malibu, USA", price: "$3,200,000", funded: 64, roi: "16.4%" },
  { img: property4, title: "Alpine Summit Chalet", location: "Zermatt, Switzerland", price: "$4,100,000", funded: 45, roi: "13.6%" },
];

export default function AvailableProperties() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="properties" className="section-padding-lg">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Current Offerings</p>
        <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
          Available <span className="italic text-gold-gradient">Properties</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {properties.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            className="group relative overflow-hidden rounded-sm border border-border bg-card cursor-pointer hover:border-primary/30 transition-colors duration-500"
          >
            {/* Image with hover zoom */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover image-zoom group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

              {/* Price slides up on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="font-display text-3xl font-semibold text-primary">{p.price}</p>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-display text-xl font-semibold text-foreground mb-1">{p.title}</h3>
              <p className="font-body text-xs text-muted-foreground flex items-center gap-1 mb-4">
                <MapPin size={12} /> {p.location}
              </p>

              <div className="flex items-center justify-between mb-3">
                <span className="font-body text-[10px] tracking-widest uppercase text-muted-foreground">
                  {p.funded}% Funded
                </span>
                <span className="font-body text-xs text-primary font-medium">
                  {p.roi} Target ROI
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-1 bg-accent rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${p.funded}%` } : {}}
                  transition={{ delay: 0.5 + i * 0.15, duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-gold-dark to-primary rounded-full"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
