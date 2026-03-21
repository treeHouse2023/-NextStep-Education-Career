import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  UserPlus, 
  Bell, 
  BookOpen, 
  FileEdit, 
  Trophy,
  ChevronRight
} from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Join the Community",
    description: "Connect with 600+ students",
    color: "accent",
  },
  {
    icon: Bell,
    title: "Get Daily Updates",
    description: "Jobs, Internships & Hackathons",
    color: "gold",
  },
  {
    icon: BookOpen,
    title: "Learn & Apply",
    description: "With real guidance",
    color: "primary",
  },
  {
    icon: FileEdit,
    title: "Improve Skills",
    description: "Resume & profile reviews",
    color: "accent",
  },
  {
    icon: Trophy,
    title: "Crack Opportunities",
    description: "Land your dream role",
    color: "gold",
  },
];

const colorMap = {
  accent: {
    bg: "from-accent/20 to-accent/5",
    icon: "text-accent",
    border: "border-accent/30",
    line: "bg-accent",
  },
  gold: {
    bg: "from-gold/20 to-gold/5",
    icon: "text-gold",
    border: "border-gold/30",
    line: "bg-gold",
  },
  primary: {
    bg: "from-primary/30 to-primary/5",
    icon: "text-primary",
    border: "border-primary/30",
    line: "bg-primary",
  },
};

const StudentJourney = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={sectionRef}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Your Growth Path</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            How NextStep{" "}
            <span className="text-gradient-gold">Helps You Grow</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A clear path from confusion to career clarity
          </p>
        </motion.div>

        {/* Journey Steps - Horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Desktop: Horizontal Layout */}
          <div className="hidden lg:flex items-start justify-between relative">
            {/* Connection line */}
            <div className="absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-accent via-gold to-primary opacity-30" />
            
            {steps.map((step, index) => {
              const colors = colorMap[step.color as keyof typeof colorMap];
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex flex-col items-center text-center relative z-10 w-1/5"
                >
                  {/* Step Number */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-background border-2 border-muted-foreground/30 flex items-center justify-center text-xs font-bold text-muted-foreground">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${colors.bg} border ${colors.border} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <step.icon className={`w-9 h-9 ${colors.icon}`} />
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-semibold text-foreground mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>

                  {/* Arrow (except last) */}
                  {index < steps.length - 1 && (
                    <ChevronRight className="absolute -right-4 top-8 w-8 h-8 text-muted-foreground/30" />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Mobile: Vertical Layout */}
          <div className="lg:hidden space-y-6">
            {steps.map((step, index) => {
              const colors = colorMap[step.color as keyof typeof colorMap];
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-4 relative"
                >
                  {/* Vertical line (except last) */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-gradient-to-b from-muted-foreground/30 to-transparent h-6" />
                  )}

                  {/* Step Number + Icon */}
                  <div className="relative">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                      <step.icon className={`w-7 h-7 ${colors.icon}`} />
                    </div>
                    <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-background border-2 border-muted-foreground/30 flex items-center justify-center text-xs font-bold text-muted-foreground">
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-display font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentJourney;
