import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import {
  Quote,
  Lightbulb,
  Trophy,
  TrendingUp,
  Users,
  Award,
  Globe,
  Linkedin,
  Github,
  Instagram,
  Mail,
  Phone,
  Youtube,
  ExternalLink,
} from "lucide-react";

import founderImage from "@/assets/founder.jpg";

const credentials = [
  { icon: Trophy, text: "3× Business Hackathon Winner (Rank 1)" },
  { icon: TrendingUp, text: "2+ Years in Digital Marketing & Strategy" },
  { icon: Globe, text: "Ex–Google Developer Group" },
  { icon: Award, text: "Rank 1 – Gen AI Academy (Google Cloud)" },
  { icon: Users, text: "Active Mentor to 600+ Students" },
];

const contactLinks = [
  {
    icon: Globe,
    label: "Portfolio",
    href: "https://nishant-chauhan-portfolio.vercel.app/",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nishant-chauhan-870239234/",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/treeHouse2023",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/nishant.chauhan20/",
  },
  {
    icon: Youtube,
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCSYOttdDx23-dxlJEkuzuzg",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:nishant852800@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    href: "tel:+918528000000", // change if needed
  },
];

const CreatorSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={sectionRef}>
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-muted-foreground">The Story Behind</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
              From a Senior,{" "}
              <span className="text-gradient-gold">For Every Junior</span>
            </h2>
          </motion.div>

          {/* Content */}
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 via-primary/10 to-gold/20 rounded-3xl blur-xl" />

                <div className="relative border-gradient rounded-2xl overflow-hidden">
                  <img
                    src={founderImage}
                    alt="Founder"
                    className="w-full aspect-[4/5] object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 glass-strong rounded-xl p-4">
                    <p className="font-display font-semibold text-foreground">
                      Founder & Mentor
                    </p>
                    <p className="text-sm text-muted-foreground">
                      NextStep Education & Career
                    </p>
                  </div>
                </div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-6 -right-6 w-16 h-16 glass rounded-2xl flex items-center justify-center"
                >
                  <Lightbulb className="w-8 h-8 text-gold" />
                </motion.div>
              </div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="lg:col-span-3 space-y-6"
            >

              {/* Story */}
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed"> <p> I created NextStep because I faced the same confusion every student goes through — <span className="text-foreground font-medium"> where to apply, what to learn, and whom to trust.</span> </p> <p> Over time, I started helping juniors with internships, resumes, career guidance, and technical support. What started as simple help became a strong student community. </p> <p className="text-foreground font-medium"> NextStep is not a business model. It's my way of giving back — helping students take their next step with clarity, confidence, and the right guidance. </p> </div>

              {/* Credentials */}
              <div className="glass-strong rounded-2xl p-6 border border-accent/20">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" />
                  Why Trust Me
                </h4>

                <div className="grid sm:grid-cols-2 gap-3">
                  {credentials.map((cred, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <cred.icon className="w-4 h-4 text-accent" />
                      <span>{cred.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connect Section */}
              <div className="glass-strong rounded-2xl p-6 border border-primary/20">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <ExternalLink className="w-5 h-5 text-primary" />
                  Connect With Me
                </h4>

                <div className="flex flex-wrap gap-3">
                  {contactLinks.map((link, i) => (
                    <a
                      key={i}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg border hover:bg-primary/10 transition"
                    >
                      <link.icon className="w-4 h-4" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreatorSection;