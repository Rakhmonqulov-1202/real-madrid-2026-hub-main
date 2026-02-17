import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

const matches = [
  {
    date: "Feb 16, 2026",
    time: "21:00",
    home: "Real Madrid",
    away: "Atlético Madrid",
    competition: "La Liga",
    venue: "Santiago Bernabéu",
    isHome: true,
  },
  {
    date: "Feb 22, 2026",
    time: "18:30",
    home: "Real Sociedad",
    away: "Real Madrid",
    competition: "La Liga",
    venue: "Reale Arena",
    isHome: false,
  },
  {
    date: "Mar 4, 2026",
    time: "21:00",
    home: "Real Madrid",
    away: "Bayern Munich",
    competition: "Champions League",
    venue: "Santiago Bernabéu",
    isHome: true,
  },
  {
    date: "Mar 8, 2026",
    time: "16:15",
    home: "Real Madrid",
    away: "Villarreal",
    competition: "La Liga",
    venue: "Santiago Bernabéu",
    isHome: true,
  },
];

const MatchesSection = () => {
  return (
    <section id="matches" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            UPCOMING <span className="text-gradient-gold">MATCHES</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {matches.map((match, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-5 flex flex-col md:flex-row items-start md:items-center gap-4 card-hover"
            >
              <div className="flex-shrink-0">
                <span className="inline-block px-3 py-1 text-xs font-heading tracking-wider uppercase bg-gold/10 text-gold-dark rounded-sm border border-gold/20">
                  {match.competition}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-heading text-lg font-semibold text-foreground">
                  <span className={match.isHome ? "text-gold-dark" : ""}>
                    {match.home}
                  </span>
                  <span className="text-muted-foreground mx-2">vs</span>
                  <span className={!match.isHome ? "text-gold-dark" : ""}>
                    {match.away}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {match.date}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {match.time}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MatchesSection;
