import { motion } from "framer-motion";
import { Linkedin, MessageCircle, Heart, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">

          {/* Logo & Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            {/* Logo */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="NextStep Logo"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-left">
                <h3 className="font-display font-bold text-xl text-foreground">
                  NextStep
                </h3>
                <p className="text-xs text-muted-foreground tracking-wider uppercase">
                  Education & Career
                </p>
              </div>
            </div>

            {/* Mission */}
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-2">
              Helping students move from{" "}
              <span className="text-gradient-cyan font-medium">Learning</span> to{" "}
              <span className="text-gradient-gold font-medium">Earning</span>
            </p>
            <p className="text-sm text-muted-foreground/70">
              A student-led, senior-driven community platform providing verified opportunities, guidance, and career clarity — completely free.
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <a
              href="https://www.linkedin.com/company/nextstep-%E2%80%93-education-and-career/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl glass border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
            >
              <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>

            <a
              href="https://chat.whatsapp.com/GLOj0bmLve87lyHmN3FDe5"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl glass border border-border/50 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 group"
            >
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>

            <a
              href="mailto:@nextstepeducation20@gmail.com"
              className="w-12 h-12 rounded-xl glass border border-border/50 flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/50 hover:bg-gold/5 transition-all duration-300 group"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
          </motion.div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

          {/* Bottom */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground"
          >
            <p>© 2026 NextStep. All rights reserved.</p>

            <p className="flex items-center gap-2">
              Made{" "}
              
              for students 100% Free
            </p>
          </motion.div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;