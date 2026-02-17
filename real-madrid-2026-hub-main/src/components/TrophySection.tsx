import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

const stats = [
  { label: "Champions League", count: 15, icon: "🏆" },
  { label: "La Liga", count: 36, icon: "🥇" },
  { label: "Copa del Rey", count: 20, icon: "🏅" },
  { label: "Club World Cup", count: 5, icon: "🌍" },
];

const TrophySection = () => {
  return (
    <section id="trophies" className="py-20 bg-gradient-navy">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Trophy className="mx-auto text-gold mb-4" size={36} />
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">
            TROPHY <span className="text-gradient-gold">CABINET</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-lg border border-navy-light/50 bg-navy-light/20 backdrop-blur-sm"
            >
              <span className="text-3xl mb-2 block">{stat.icon}</span>
              <span className="font-heading text-5xl md:text-6xl font-bold text-gradient-gold block mb-2">
                {stat.count}
              </span>
              <span className="text-primary-foreground/60 text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrophySection;
