import { motion } from "framer-motion";
import communityBg from "@/assets/community-bg.jpg";

const JoinCTA = () => {
  return (
    <section id="community" className="relative">
      {/* CTA with background */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={communityBg}
          alt="Stargazer community"
          loading="lazy"
          width={1920}
          height={900}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute top-0 left-0 right-0 h-32 gradient-fade-top" />
        <div className="absolute bottom-0 left-0 right-0 h-32 gradient-fade-bottom" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-display text-foreground mb-6"
          >
            JOIN THE STARGAZER WORLD
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl font-body text-sm md:text-base text-foreground/70 leading-relaxed mb-8"
          >
            Our community is a call to the Stargazers — to those willing to experience firsthand, to create continuously, and to leave behind traces of real emotion. Here, you do not simply enter a world — you participate in its becoming.
          </motion.p>
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            href="#"
            className="font-heading text-sm tracking-[0.2em] bg-primary/20 border border-primary/40 px-8 py-3 text-primary hover:bg-primary/30 transition-colors duration-300"
          >
            BECOME A STARGAZER
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default JoinCTA;
