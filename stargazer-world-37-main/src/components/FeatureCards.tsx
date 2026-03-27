import { motion } from "framer-motion";
import missionImg from "@/assets/mission.jpg";
import gameImg from "@/assets/game.jpg";
import communityImg from "@/assets/community-bg.jpg";

const cards = [
  {
    title: "EOS MISSION",
    description: "Start your voyage on the five star vein here",
    image: missionImg,
    cta: "LEARN MORE",
  },
  {
    title: "GAME",
    description: "Experience the stargazer world through games",
    image: gameImg,
    cta: "LEARN MORE",
  },
  {
    title: "COMMUNITY",
    description: "You are invited to visit the stargazer town",
    image: communityImg,
    cta: "LEARN MORE",
  },
];

const FeatureCards = () => {
  return (
    <section id="matrix" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="group relative overflow-hidden cursor-pointer"
          >
            <div className="relative h-80 overflow-hidden">
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/60 group-hover:bg-background/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <h3 className="font-display text-lg tracking-[0.2em] text-foreground mb-3">
                  {card.title}
                </h3>
                <p className="font-body text-sm text-foreground/60 mb-6">
                  {card.description}
                </p>
                <span className="font-heading text-xs tracking-[0.3em] text-primary border-b border-primary/30 pb-1 group-hover:border-primary transition-colors">
                  {card.cta}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCards;
