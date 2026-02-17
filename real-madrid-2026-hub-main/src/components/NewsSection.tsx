import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";

const articles = [
  {
    title: "Mbappé Scores Hat-Trick in Derby Win",
    excerpt: "Kylian Mbappé delivered a sensational performance with three goals against Atlético Madrid at the Bernabéu.",
    category: "Match Report",
    date: "Feb 16, 2026",
    readTime: "4 min",
  },
  {
    title: "Bellingham Named La Liga Player of the Month",
    excerpt: "The English midfielder continues his extraordinary form, earning his third monthly award this season.",
    category: "Awards",
    date: "Feb 12, 2026",
    readTime: "2 min",
  },
  {
    title: "Champions League Draw: Bayern Munich Awaits",
    excerpt: "Real Madrid to face Bayern Munich in the Round of 16 in a repeat of last season's semi-final clash.",
    category: "Champions League",
    date: "Feb 10, 2026",
    readTime: "3 min",
  },
  {
    title: "New Santiago Bernabéu Retractable Pitch Unveiled",
    excerpt: "The state-of-the-art retractable pitch system is now fully operational, allowing multi-purpose events.",
    category: "Stadium",
    date: "Feb 5, 2026",
    readTime: "5 min",
  },
];

const NewsSection = () => {
  return (
    <section id="news" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            LATEST <span className="text-gradient-gold">NEWS</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card border border-border rounded-lg overflow-hidden card-hover cursor-pointer"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 text-xs font-heading tracking-wider uppercase bg-accent/10 text-gold-dark rounded-sm border border-accent/20">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={12} />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-gold-dark transition-colors mb-2">
                  {article.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                  <span className="flex items-center gap-1 text-xs font-heading uppercase tracking-wider text-accent group-hover:gap-2 transition-all">
                    Read More <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
