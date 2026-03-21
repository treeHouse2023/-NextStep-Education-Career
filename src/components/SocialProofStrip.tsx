import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "I used to feel lost about where to apply. Through NextStep updates, I got to know about a few internships and even received 1 interview call.",
    name: "Mehak Sharma",
    role: "BCA Student, St. Soilder, Jalandhar",
  },
  {
    quote:
      "My resume was very basic before. After some guidance, I improved it and started getting better responses from applications.",
    name: "Aniket Madhar",
    role: "BCA Student, DAV University, Jalandhar",
  },
  {
    quote:
      "I wasn’t aware of hackathons and GDG events. Getting regular updates helped me explore opportunities and start participating.",
    name: "Rohit Kumar",
    role: "Computer Science Student, Doaba College, Jalandhar",
  },
  {
    quote:
      "Small suggestions on portfolio and projects helped me build something presentable. It boosted my confidence while applying.",
    name: "Yuvraj Singh",
    role: "BCA Student, Lovely Professional University, Jalandhar",
  },
  {
    quote:
      "I found a few part-time and freelance opportunities through shared updates. It wasn’t big, but it helped me gain real experience.",
    name: "Lalit Kumar",
    role: "BCA Student, DAV University, Jalandhar",
  },
  {
    quote:
      "Regular internship and job updates helped me stay consistent. Even if I didn’t get selected immediately, I understood the process better.",
    name: "Neha Gupta",
    role: "Commerce Student, St. Soldier Institute, Jalandhar",
  },
];

const SocialProofStrip = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  return (
    <section className="relative py-16 lg:py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-gold/5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={sectionRef}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Built With Students,{" "}
            <span className="text-gradient-cyan">Growing With Students</span>
          </h2>
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative glass rounded-xl p-6 border border-border/50 hover:border-accent/30 transition-colors duration-300"
            >
              <Quote className="w-8 h-8 text-accent/30 mb-3" />
              
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-accent">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofStrip;
