import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, Bell, FileCheck, MessageSquare } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: 900,
    suffix: "+",
    label: "Students Guided",
    color: "accent",
  },
  {
    icon: Bell,
    value: 100,
    suffix: "%",
    label: "Daily Updates",
    description: "Jobs, Internships & Hackathons",
    color: "gold",
  },
  {
    icon: FileCheck,
    value: 60,
    suffix: "+",
    label: "Resume Reviews",
    description: "& Career Guidance",
    color: "primary",
  },
  {
    icon: MessageSquare,
    value: 950,
    suffix: "+",
    label: "Active Community",
    description: "Members",
    color: "accent",
  },
];

const colorMap = {
  accent: {
    bg: "from-accent/20 to-accent/5",
    icon: "text-accent",
    glow: "shadow-accent/20",
    border: "border-accent/30",
  },
  gold: {
    bg: "from-gold/20 to-gold/5",
    icon: "text-gold",
    glow: "shadow-gold/20",
    border: "border-gold/30",
  },
  primary: {
    bg: "from-primary/30 to-primary/5",
    icon: "text-primary",
    glow: "shadow-primary/20",
    border: "border-primary/30",
  },
};

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display text-4xl lg:text-5xl font-bold">
      {count}{suffix}
    </span>
  );
};

const ImpactSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={sectionRef}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-muted-foreground">Real Results</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Impact{" "}
            <span className="text-gradient-cyan">So Far</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => {
            const colors = colorMap[stat.color as keyof typeof colorMap];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative glass rounded-2xl p-6 border ${colors.border} hover:shadow-lg hover:${colors.glow} transition-all duration-500`}
              >
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500`} />
                
                <div className="relative z-10 text-center">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colors.bg} flex items-center justify-center mx-auto mb-4`}>
                    <stat.icon className={`w-7 h-7 ${colors.icon}`} />
                  </div>

                  {/* Counter */}
                  <div className="text-gradient-cyan mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>

                  {/* Label */}
                  <p className="font-medium text-foreground">{stat.label}</p>
                  {stat.description && (
                    <p className="text-sm text-muted-foreground">{stat.description}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Impact Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-lg lg:text-xl text-muted-foreground">
            <span className="text-foreground font-semibold">This is not theory.</span>{" "}
            This is real help, delivered daily.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactSection;
