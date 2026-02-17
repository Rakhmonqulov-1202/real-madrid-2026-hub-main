import { motion } from "framer-motion";

const milestones = [
  { year: "1902", title: "Club Founded", desc: "Madrid Football Club is established on March 6, 1902." },
  { year: "1920", title: "Royal Title Granted", desc: "King Alfonso XIII bestows the 'Real' (Royal) prefix." },
  { year: "1956", title: "First European Cup", desc: "Real Madrid wins the inaugural European Cup, the first of five consecutive titles." },
  { year: "1960", title: "5 Consecutive European Cups", desc: "A feat never replicated — five straight European Cup victories from 1956 to 1960." },
  { year: "2002", title: "The Galácticos Era", desc: "Zinedine Zidane's iconic volley seals the 9th Champions League title." },
  { year: "2014", title: "La Décima", desc: "After 12 years, Real Madrid wins their 10th Champions League in Lisbon." },
  { year: "2022", title: "14th Champions League", desc: "Historic comeback wins against PSG, Chelsea, and Man City en route to glory." },
  { year: "2024", title: "15th Champions League", desc: "A record-extending 15th European title at Wembley Stadium." },
];

const HistorySection = () => {
  return (
    <section id="history" className="py-20 bg-gradient-navy">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">
            CLUB <span className="text-gradient-gold">HISTORY</span>
          </h2>
          <p className="text-primary-foreground/50 mt-3">Over a Century of Glory</p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-navy-light" />

          {milestones.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative flex items-start mb-10 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } flex-row`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-accent -translate-x-1.5 mt-1.5 z-10" />

              {/* Content */}
              <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:ml-auto"}`}>
                <span className="font-heading text-accent text-sm tracking-widest">{item.year}</span>
                <h3 className="font-heading text-lg font-semibold text-primary-foreground mt-1">{item.title}</h3>
                <p className="text-primary-foreground/50 text-sm mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HistorySection;
