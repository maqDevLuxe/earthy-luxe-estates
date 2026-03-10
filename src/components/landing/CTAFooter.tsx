import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function CTAFooter() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <>
      {/* CTA Section */}
      <section ref={ref} className="section-padding-lg bg-card border-t border-border">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="font-body text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Get Started</p>
          <h2 className="font-display text-4xl md:text-6xl font-light text-foreground mb-6">
            Begin Your <span className="italic text-gold-gradient">Investment Journey</span>
          </h2>
          <p className="font-body text-base text-muted-foreground mb-10 max-w-xl mx-auto">
            Join 12,000+ investors building wealth through premium real estate. Create your account in minutes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:w-80 px-6 py-4 bg-accent border border-border rounded-sm font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <button className="w-full sm:w-auto px-10 py-4 bg-primary text-primary-foreground font-body text-xs tracking-[0.3em] uppercase rounded-sm hover:bg-gold-light transition-colors duration-300">
              Create Account
            </button>
          </div>
          <p className="mt-4 font-body text-[10px] text-muted-foreground">
            Accredited investors only. By signing up you agree to our Terms of Service.
          </p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-16 md:px-12 lg:px-20 xl:px-32 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <a href="#" className="font-display text-2xl font-semibold tracking-wide text-primary">
                AURUM<span className="text-foreground">ESTATES</span>
              </a>
              <p className="mt-4 font-body text-sm text-muted-foreground leading-relaxed">
                Institutional-grade luxury real estate investing, accessible to all accredited investors.
              </p>
            </div>

            {[
              { title: "Platform", links: ["Properties", "How It Works", "Returns", "Dashboard"] },
              { title: "Company", links: ["About Us", "Careers", "Press", "Contact"] },
              { title: "Legal", links: ["Terms of Service", "Privacy Policy", "Risk Disclosure", "SEC Filings"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-body text-[10px] tracking-[0.3em] uppercase text-primary mb-4">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-[10px] text-muted-foreground">
              © 2026 Aurum Estates. All rights reserved. Investments involve risk.
            </p>
            <div className="flex gap-6">
              {["Twitter", "LinkedIn", "Instagram"].map((social) => (
                <a key={social} href="#" className="font-body text-[10px] tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
