import { motion } from "framer-motion";
import { MapPin, Users, Calendar, Sparkles } from "lucide-react";
import stadiumImg from "@/assets/stadium.jpg";

const features = [
  { icon: Users, label: "Capacity", value: "85,000" },
  { icon: Calendar, label: "Opened", value: "1947" },
  { icon: MapPin, label: "Location", value: "Madrid, Spain" },
  { icon: Sparkles, label: "Renovation", value: "2023–2025" },
];

const StadiumSection = () => {
  return (
    <section id="stadium" className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            SANTIAGO <span className="text-gradient-gold">BERNABÉU</span>
          </h2>
          <p className="text-muted-foreground mt-3">The Cathedral of Football</p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-lg overflow-hidden"
          >
            <img
              src={stadiumImg}
              alt="Santiago Bernabéu Stadium"
              className="w-full h-auto rounded-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent rounded-lg" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              The Santiago Bernabéu, completely renovated between 2023 and 2025, now features a 
              retractable roof, a retractable pitch, and a 360-degree wraparound screen — making 
              it one of the most advanced stadiums in the world. It hosts not only football matches 
              but world-class concerts, events, and exhibitions.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              The stadium's futuristic titanium and glass façade illuminates the Madrid skyline at 
              night, while its capacity of 85,000 seats ensures an electrifying atmosphere for every 
              match. The renovation cost exceeded €1.7 billion, cementing it as a landmark of modern 
              sports architecture.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feat, i) => (
                <motion.div
                  key={feat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-lg border border-border bg-card"
                >
                  <feat.icon className="text-accent shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{feat.label}</p>
                    <p className="font-heading text-sm font-semibold text-foreground">{feat.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StadiumSection;
