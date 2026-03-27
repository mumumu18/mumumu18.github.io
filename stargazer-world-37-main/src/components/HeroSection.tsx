import { motion } from "framer-motion";
import heroImg from "@/assets/hero-eclipse.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background image */}
      <img
        src={heroImg}
        alt="Cosmic eclipse over alien landscape"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 gradient-fade-bottom" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full pb-24 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-3xl md:text-5xl lg:text-6xl font-display text-bright text-glow mb-6"
        >
          WELCOME TO THE STARGAZER WORLD
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="max-w-2xl space-y-3"
        >
          <p className="font-body text-base md:text-lg text-foreground/70 leading-relaxed">
            In the digital age, the virtual and the real are merging.
          </p>
          <p className="font-body text-base md:text-lg text-foreground/70 leading-relaxed">
            Humans migrate into data. Data learns to be human.
          </p>
          <p className="font-body text-base md:text-lg text-foreground/70 leading-relaxed">
            We pass each other on a blurring boundary,
          </p>
          <p className="font-body text-base md:text-lg text-foreground/70 leading-relaxed">
            trading what once belonged to each of us alone.
          </p>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.3 }}
          className="mt-8 font-body text-sm md:text-base text-primary/80 italic"
        >
          Stargazer was born on that boundary. A world in the process of becoming.
        </motion.p>
      </div>
    </section>
  );
};

export default HeroSection;
