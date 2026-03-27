import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const roles = [
  {
    title: "AN EXPLORER",
    lines: [
      "Walk the landscapes. Follow the stories.",
      "Collect six senses—inside the vehicles, where the boundaries blur.",
    ],
  },
  {
    title: "A BUILDER",
    lines: [
      "Code the boundary. Design the vehicles.",
      "Create the lifestyle, write the stories.",
      "Shape the world—and watch it merge with reality.",
    ],
  },
];

const RolesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 px-6">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-2xl md:text-4xl font-display text-center text-foreground mb-16"
      >
        WHO ARE YOU HERE?
      </motion.h2>

      <div ref={ref} className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16">
        {roles.map((role, i) => (
          <motion.div
            key={role.title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.2 }}
            className="text-center md:text-left"
          >
            <h3 className="font-heading text-xl tracking-[0.3em] text-primary mb-4">
              {role.title}
            </h3>
            {role.lines.map((line, j) => (
              <p key={j} className="font-body text-sm md:text-base text-foreground/60 leading-relaxed mb-2">
                {line}
              </p>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default RolesSection;
