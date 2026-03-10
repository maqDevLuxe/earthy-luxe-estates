import { motion } from "framer-motion";
import heroImg from "@/assets/hero-property.jpg";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Slow-zoom background */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1.15 }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
      >
        <img src={heroImg} alt="Luxury beachfront property" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/60" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-6"
        >
          Luxury Real Estate Crowdfunding
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-foreground max-w-5xl leading-tight"
        >
          Invest in the World's
          <span className="block text-gold-gradient font-semibold italic">Finest Properties</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mt-8 font-body text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed"
        >
          Access exclusive luxury real estate investments starting from $1,000. Diversify your portfolio with institutional-grade properties worldwide.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <button className="px-10 py-4 bg-primary text-primary-foreground font-body text-xs tracking-[0.3em] uppercase rounded-sm hover:bg-gold-light transition-colors duration-300">
            Explore Properties
          </button>
          <button className="px-10 py-4 border border-primary/40 text-foreground font-body text-xs tracking-[0.3em] uppercase rounded-sm hover:border-primary hover:text-primary transition-all duration-300">
            How It Works
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="absolute bottom-0 left-0 right-0 border-t border-border/30 bg-background/40 backdrop-blur-md"
        >
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-border/30">
            {[
              { value: "$340M+", label: "Total Invested" },
              { value: "14.2%", label: "Avg. Annual Return" },
              { value: "12,000+", label: "Active Investors" },
              { value: "98%", label: "Funded Rate" },
            ].map((stat) => (
              <div key={stat.label} className="py-6 text-center">
                <p className="font-display text-2xl md:text-3xl font-semibold text-primary">{stat.value}</p>
                <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
