import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface NarrativeBlockProps {
  title: string;
  paragraphs: string[];
  delay?: number;
}

const NarrativeBlock = ({ title, paragraphs, delay = 0 }: NarrativeBlockProps) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      className="max-w-3xl mx-auto text-center"
    >
      <h3 className="font-heading text-lg md:text-xl tracking-[0.3em] text-primary/80 mb-4">
        {title}
      </h3>
      {paragraphs.map((p, i) => (
        <p key={i} className="font-body text-sm md:text-base text-foreground/60 leading-relaxed mb-3">
          {p}
        </p>
      ))}
    </motion.div>
  );
};

const NarrativeSection = () => {
  return (
    <section id="world" className="relative py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto space-y-20">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-display text-center text-foreground mb-16"
        >
          WHAT'S HERE?
        </motion.h2>

        <NarrativeBlock
          title="A JOURNEY"
          paragraphs={[
            "The STARGAZER Journey pieces you back together through experience. It begins with a cosmic question, moves across worlds, then turns inward.",
            "Six Star Veins awaken six fading senses. What remains is not data, but feeling—and the power to choose.",
          ]}
        />

        <div className="section-divider" />

        <NarrativeBlock
          title="A LIVING SYSTEM"
          paragraphs={[
            "This is not just a game. AI-driven towns evolve. Exploration connects to real locations.",
            "Vehicles, bases, and MODs are built from the ground up. Creation shapes experience—and experience shapes what will one day be built in reality.",
          ]}
          delay={0.1}
        />

        <div className="section-divider" />

        <NarrativeBlock
          title="A COMMUNITY THAT REFUSES TO FADE"
          paragraphs={[
            "Stargazers shape the world they enter. Every path and creation becomes part of the universe.",
            "We value presence over speed, lived experience over perfection. When data turns to dust, what endures is what you felt here. You are welcome to remain.",
          ]}
          delay={0.2}
        />
      </div>
    </section>
  );
};

export default NarrativeSection;
