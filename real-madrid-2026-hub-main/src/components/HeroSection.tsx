import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Santiago Bernabéu Stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-heading text-sm md:text-base tracking-[0.4em] uppercase text-gold mb-4"
        >
          Hala Madrid y Nada Más
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none mb-6"
        >
          <span className="text-primary-foreground">REAL</span>
          <br />
          <span className="text-gradient-gold">MADRID</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-primary-foreground/60 text-lg md:text-xl font-light max-w-xl mx-auto mb-8"
        >
          The most successful club in football history. 15 Champions League titles
          and counting.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#squad"
            className="px-8 py-3 bg-gold text-accent-foreground font-heading text-sm tracking-widest uppercase font-semibold rounded-sm hover:bg-gold-dark transition-colors duration-300"
          >
            View Squad
          </a>
          <a
            href="#matches"
            className="px-8 py-3 border border-primary-foreground/30 text-primary-foreground font-heading text-sm tracking-widest uppercase font-semibold rounded-sm hover:border-gold hover:text-gold transition-colors duration-300"
          >
            Upcoming Matches
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="text-primary-foreground/40" size={28} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
