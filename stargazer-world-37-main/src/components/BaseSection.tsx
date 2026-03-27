import { motion } from "framer-motion";
import baseImg from "@/assets/base-landscape.jpg";

const BaseSection = () => {
  return (
    <section id="zenith" className="relative py-24 md:py-32">
      {/* Full-width image */}
      <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
        <img
          src={baseImg}
          alt="Stargazer Base in alien desert"
          loading="lazy"
          width={1920}
          height={900}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/40" />
        <div className="absolute top-0 left-0 right-0 h-32 gradient-fade-top" />
        <div className="absolute bottom-0 left-0 right-0 h-32 gradient-fade-bottom" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-display text-foreground mb-6"
          >
            STARGAZER BASE
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl font-body text-sm md:text-base text-foreground/70 leading-relaxed mb-8"
          >
            Set within vast and extreme terrain, it connects the physical world with the Stargazer universe — a base that can be reached, revisited, and continually built. Not a static facility, but a world in the making.
          </motion.p>
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            href="#"
            className="font-heading text-sm tracking-[0.2em] border border-foreground/30 px-6 py-2.5 text-foreground hover:bg-foreground/10 transition-colors duration-300"
          >
            LEARN MORE
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default BaseSection;
