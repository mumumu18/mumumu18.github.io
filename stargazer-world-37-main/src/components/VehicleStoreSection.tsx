import { motion } from "framer-motion";
import vehicleImg from "@/assets/vehicle.jpg";
import storeImg from "@/assets/store-cover.jpg";

const items = [
  {
    id: "vehicle",
    title: "VEHICLE",
    description: "View the latest vehicle",
    image: vehicleImg,
  },
  {
    id: "store",
    title: "STORE",
    description: "View the top hit product",
    image: storeImg,
  },
];

const VehicleStoreSection = () => {
  return (
    <section id="store" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            id={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="group relative overflow-hidden cursor-pointer"
          >
            <div className="relative h-72 md:h-96 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-background/50 group-hover:bg-background/30 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <h3 className="font-display text-xl md:text-2xl tracking-[0.2em] text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-foreground/60 mb-6">
                  {item.description}
                </p>
                <span className="font-heading text-xs tracking-[0.3em] text-primary border-b border-primary/30 pb-1 group-hover:border-primary transition-colors">
                  LEARN MORE
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default VehicleStoreSection;
