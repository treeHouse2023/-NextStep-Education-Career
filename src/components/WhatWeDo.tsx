import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Briefcase,
  Award,
  FileText,
  Users,
  Code,
  Landmark,
  Globe,
  GraduationCap,
  Trophy,
} from "lucide-react";

const services = [
  {
    icon: Briefcase,
    title: "Internship & Job Alerts",
    description: "Daily verified opportunities from top companies, startups, and organizations.",
    color: "accent",
  },
  {
    icon: Award,
    title: "Free Certifications",
    description: "Curated list of free courses and certifications to boost your profile.",
    color: "gold",
  },
  {
    icon: FileText,
    title: "Resume Review",
    description: "Personal feedback on your resume to make it stand out to recruiters.",
    color: "primary",
  },
  {
    icon: Users,
    title: "Interview Preparation",
    description: "Tips, mock interviews, and resources to ace your next interview.",
    color: "accent",
  },
  {
    icon: Code,
    title: "Technical Guidance",
    description: "Learn the right skills, projects, and technologies for your career path.",
    color: "gold",
  },
  {
    icon: Globe,
    title: "Freelancing Guidance",
    description: "Start your freelancing journey with proven strategies and platforms.",
    color: "primary",
  },
  {
    icon: Landmark,
    title: "Government Job Updates",
    description: "Stay updated with latest government job notifications and exams.",
    color: "accent",
  },
  {
    icon: GraduationCap,
    title: "Career Roadmaps",
    description: "Clear paths and milestones for different career trajectories.",
    color: "gold",
  },
  {
    icon: Trophy,
    title: "Hackathon Updates",
    description: "National & college-level hackathons, team-building, and preparation resources.",
    color: "primary",
  },
];

const colorMap = {
  accent: {
    bg: "from-accent/20 to-accent/5",
    icon: "text-accent",
    border: "hover:border-accent/50",
    glow: "group-hover:bg-accent/20",
  },
  gold: {
    bg: "from-gold/20 to-gold/5",
    icon: "text-gold",
    border: "hover:border-gold/50",
    glow: "group-hover:bg-gold/20",
  },
  primary: {
    bg: "from-primary/30 to-primary/5",
    icon: "text-primary",
    border: "hover:border-primary/50",
    glow: "group-hover:bg-primary/20",
  },
};

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const colors = colorMap[service.color as keyof typeof colorMap];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative glass rounded-2xl p-6 border border-border/50 ${colors.border} transition-all duration-500 cursor-pointer overflow-hidden`}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      {/* Glow effect */}
      <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl transition-all duration-500 opacity-0 ${colors.glow}`} />

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colors.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <service.icon className={`w-7 h-7 ${colors.icon}`} />
        </div>

        {/* Content */}
        <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-gradient-cyan transition-all duration-300">
          {service.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
};

const WhatWeDo = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold/30 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-sm text-muted-foreground">What We Offer</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          >
            Everything You Need to{" "}
            <span className="text-gradient-gold">Succeed</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            From finding opportunities to preparing for interviews — we've got you covered at every step.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
