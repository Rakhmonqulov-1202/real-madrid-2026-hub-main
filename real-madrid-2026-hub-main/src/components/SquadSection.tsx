import { motion } from "framer-motion";
import { useState } from "react";
import courtoisImg from "@/assets/players/courtois.jpg";
import carvajalImg from "@/assets/players/carvajal.jpg";
import rudigerImg from "@/assets/players/rudiger.jpg";
import bellinghamImg from "@/assets/players/bellingham.jpg";
import modricImg from "@/assets/players/modric.jpg";
import viniciusImg from "@/assets/players/vinicius.jpg";
import mbappeImg from "@/assets/players/mbappe.jpg";
import rodrygoImg from "@/assets/players/rodrygo.jpg";
import militaoImg from "@/assets/players/militao.jpg";
import valverdeImg from "@/assets/players/kroos-valverde.jpg";

type Position = "All" | "Goalkeeper" | "Defender" | "Midfielder" | "Forward";

const players = [
  { name: "Thibaut Courtois", number: 1, position: "Goalkeeper" as const, nationality: "🇧🇪 Belgium", age: 33, image: courtoisImg, stats: { apps: 28, clean: 14 } },
  { name: "Dani Carvajal", number: 2, position: "Defender" as const, nationality: "🇪🇸 Spain", age: 34, image: carvajalImg, stats: { apps: 22, goals: 2 } },
  { name: "Éder Militão", number: 3, position: "Defender" as const, nationality: "🇧🇷 Brazil", age: 28, image: militaoImg, stats: { apps: 30, goals: 3 } },
  { name: "Antonio Rüdiger", number: 22, position: "Defender" as const, nationality: "🇩🇪 Germany", age: 33, image: rudigerImg, stats: { apps: 32, goals: 4 } },
  { name: "Jude Bellingham", number: 5, position: "Midfielder" as const, nationality: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 England", age: 22, image: bellinghamImg, stats: { apps: 34, goals: 18 } },
  { name: "Luka Modrić", number: 10, position: "Midfielder" as const, nationality: "🇭🇷 Croatia", age: 40, image: modricImg, stats: { apps: 26, goals: 4 } },
  { name: "Federico Valverde", number: 8, position: "Midfielder" as const, nationality: "🇺🇾 Uruguay", age: 27, image: valverdeImg, stats: { apps: 33, goals: 7 } },
  { name: "Vinícius Jr.", number: 7, position: "Forward" as const, nationality: "🇧🇷 Brazil", age: 25, image: viniciusImg, stats: { apps: 34, goals: 22 } },
  { name: "Kylian Mbappé", number: 9, position: "Forward" as const, nationality: "🇫🇷 France", age: 27, image: mbappeImg, stats: { apps: 35, goals: 28 } },
  { name: "Rodrygo", number: 11, position: "Forward" as const, nationality: "🇧🇷 Brazil", age: 25, image: rodrygoImg, stats: { apps: 30, goals: 12 } },
];

const positions: Position[] = ["All", "Goalkeeper", "Defender", "Midfielder", "Forward"];

const SquadSection = () => {
  const [filter, setFilter] = useState<Position>("All");
  const filtered = filter === "All" ? players : players.filter((p) => p.position === filter);

  return (
    <section id="squad" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            FIRST TEAM <span className="text-gradient-gold">SQUAD</span>
          </h2>
          <p className="text-muted-foreground mt-3">Season 2025/26</p>
        </motion.div>

        {/* Position Filter */}
        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {positions.map((pos) => (
            <button
              key={pos}
              onClick={() => setFilter(pos)}
              className={`px-5 py-2 font-heading text-xs tracking-widest uppercase rounded-sm border transition-all duration-300 ${
                filter === pos
                  ? "bg-accent text-accent-foreground border-accent"
                  : "border-border text-muted-foreground hover:border-accent hover:text-accent"
              }`}
            >
              {pos}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {filtered.map((player, i) => (
            <motion.div
              key={player.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              layout
              className="group relative bg-card border border-border rounded-lg overflow-hidden card-hover cursor-pointer"
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={player.image}
                  alt={player.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <span className="absolute top-3 left-3 font-heading text-5xl font-bold text-primary-foreground/20 group-hover:text-accent/40 transition-colors">
                  {player.number}
                </span>
                {/* Hover overlay with stats */}
                <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                  <p className="text-primary-foreground/60 text-xs uppercase tracking-wider mb-2">{player.nationality}</p>
                  <p className="text-primary-foreground text-sm font-heading">Age: {player.age}</p>
                  <div className="mt-3 flex gap-4 text-center">
                    <div>
                      <p className="text-gradient-gold font-heading text-2xl font-bold">{player.stats.apps}</p>
                      <p className="text-primary-foreground/50 text-[10px] uppercase tracking-wider">Apps</p>
                    </div>
                    <div>
                      <p className="text-gradient-gold font-heading text-2xl font-bold">
                        {"goals" in player.stats ? player.stats.goals : ("clean" in player.stats ? player.stats.clean : 0)}
                      </p>
                      <p className="text-primary-foreground/50 text-[10px] uppercase tracking-wider">
                        {"clean" in player.stats ? "Clean" : "Goals"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="font-heading text-sm font-semibold tracking-wide uppercase text-foreground">
                  {player.name}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                  {player.position}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SquadSection;
