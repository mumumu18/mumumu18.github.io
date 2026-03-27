import { motion } from "framer-motion";

const FooterSection = () => {
  return (
    <footer id="join" className="py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-display text-foreground mb-8"
        >
          BE ONE OF US
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-3 mb-10"
        >
          <p className="font-body text-sm md:text-base text-foreground/60">
            The Expedition is now open.
          </p>
          <p className="font-body text-sm md:text-base text-foreground/60">
            For those who build, create, and dare to explore what mobility can become.
          </p>
          <p className="font-body text-sm md:text-base text-foreground/60">
            Connect to the Star Vein.
          </p>
          <p className="font-body text-sm md:text-base text-primary/80 italic">
            Join us.
          </p>
        </motion.div>

        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          href="#"
          className="inline-block font-heading text-sm tracking-[0.2em] border border-primary/40 px-8 py-3 text-primary hover:bg-primary/10 transition-colors duration-300 text-glow"
        >
          JOIN THE EXPEDITION
        </motion.a>
      </div>

      {/* Bottom bar */}
      <div className="mt-24 border-t border-border/30 pt-8 text-center">
        <p className="font-heading text-xs tracking-[0.3em] text-muted-foreground">
          © 2026 STARGAZER WORLD — ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
