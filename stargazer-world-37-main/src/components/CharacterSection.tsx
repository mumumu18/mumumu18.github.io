import { motion } from "framer-motion";
import characterImg from "@/assets/character-guide.jpg";

const CharacterSection = () => {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <div className="relative">
            <img
              src={characterImg}
              alt="Stargazer Guide - VERA"
              loading="lazy"
              width={800}
              height={1024}
              className="w-72 md:w-96 object-cover rounded-sm border border-border/30"
            />
            <div className="absolute inset-0 border border-primary/10 rounded-sm" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2 text-center md:text-left"
        >
          <h2 className="text-2xl md:text-4xl font-display text-foreground mb-2">
            STARGAZER VERA
          </h2>
          <p className="font-heading text-sm tracking-[0.2em] text-primary/70 mb-6">
            Role: Stargazer Instructor
          </p>
          <p className="font-body text-sm md:text-base text-foreground/60 leading-relaxed mb-6">
            Core instructor within the Stargazer system. Responsible for candidate selection, training, and expedition certification — the first threshold on the path to true exploration.
          </p>
          <a
            href="#"
            className="inline-block font-heading text-sm tracking-[0.2em] border border-primary/40 px-6 py-2.5 text-primary hover:bg-primary/10 transition-colors duration-300"
          >
            FIND YOUR ROLE
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CharacterSection;
