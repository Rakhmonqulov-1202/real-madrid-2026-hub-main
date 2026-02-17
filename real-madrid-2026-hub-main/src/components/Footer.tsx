import { Youtube, Twitter, Instagram, Facebook } from "lucide-react";

const socialLinks = [
  { icon: Twitter, label: "Twitter" },
  { icon: Instagram, label: "Instagram" },
  { icon: Youtube, label: "YouTube" },
  { icon: Facebook, label: "Facebook" },
];

const footerLinks = {
  "Club": ["About", "History", "Foundation", "Transparency"],
  "Tickets": ["Matches", "Season Tickets", "VIP Hospitality", "Stadium Tour"],
  "Shop": ["Home Kit", "Away Kit", "Training", "Accessories"],
};

const Footer = () => {
  return (
    <footer className="bg-navy pt-16 pb-8 border-t border-navy-light/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <span className="font-heading text-xl font-bold tracking-wider text-primary-foreground">
              REAL <span className="text-gradient-gold">MADRID</span>
            </span>
            <p className="text-primary-foreground/40 text-sm mt-2 leading-relaxed">
              Club de Fútbol · Est. 1902<br />
              Santiago Bernabéu, Madrid, Spain
            </p>
            <div className="flex items-center gap-3 mt-4">
              {socialLinks.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-navy-light flex items-center justify-center text-primary-foreground/40 hover:text-accent hover:border-accent transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading text-sm tracking-widest uppercase text-primary-foreground mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-primary-foreground/40 text-sm hover:text-accent transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-navy-light/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/30 text-xs">
            © 2026 Real Madrid C.F. All rights reserved. This is a fan-made website.
          </p>
          <p className="text-primary-foreground/30 text-xs">Made by Saidbek</p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies", "Contact"].map((link) => (
              <a key={link} href="#" className="text-primary-foreground/30 text-xs hover:text-accent transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
