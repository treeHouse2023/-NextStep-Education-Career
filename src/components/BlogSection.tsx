import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calendar, User, ArrowRight, Sparkles, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const blogs = [
  {
    id: 1,
    title: "Getting Clarity in Career Planning After Confusion",
    author: "Mehak Sharma",
    department: "Computer Science",
    university: "DAV University, Jalandhar",
    date: "Feb 5, 2026",
    excerpt:
      "With some guidance on resume building, DSA basics, and career planning, I was able to understand what to focus on instead of feeling lost.",
    featured: true,
  },
  {
    id: 2,
    title: "Taking the First Step Without Feeling Overwhelmed",
    author: "Shikha Verma",
    department: "BCA",
    university: "St. Soldier Institute, Jalandhar",
    date: "Feb 4, 2026",
    excerpt:
      "I was confused about where to start, but getting the right direction helped me begin my journey step by step with more confidence.",
    featured: false,
  },
  {
    id: 3,
    title: "Understanding the Job Market as a Beginner",
    author: "Aniket Madhar",
    department: "BCA",
    university: "DAV University, Jalandhar",
    date: "Feb 3, 2026",
    excerpt:
      "Discussions about job roles, skills, and expectations helped me understand the market better and prepare accordingly.",
    featured: false,
  },
  {
    id: 4,
    title: "Exploring Opportunities Like GDG & Hackathons",
    author: "Rohit Kumar",
    department: "Computer Science",
    university: "Doaba College, Jalandhar",
    date: "Feb 2, 2026",
    excerpt:
      "Getting updates about Google Developer Groups and hackathons helped me explore opportunities I wasn’t even aware of before.",
    featured: false,
  },
  {
    id: 5,
    title: "Improving My Resume for Better Opportunities",
    author: "Amanpreet Singh",
    department: "Information Technology",
    university: "GNA University, Phagwara",
    date: "Feb 1, 2026",
    excerpt:
      "Small improvements in my resume structure and content made it more clear and professional, which helped me feel more confident while applying.",
    featured: false,
  },
  {
    id: 6,
    title: "Building My First Portfolio Step by Step",
    author: "Yuvraj Singh",
    department: "BCA",
    university: "Lovely Professional University, Jalandhar",
    date: "Jan 31, 2026",
    excerpt:
      "With proper guidance, I was able to build my portfolio and stay updated with job opportunities regularly.",
    featured: false,
  },
  {
    id: 7,
    title: "Finding Freelancing & Part-Time Opportunities",
    author: "Lalit Kumar",
    department: "BCA",
    university: "DAV University, Jalandhar",
    date: "Jan 30, 2026",
    excerpt:
      "Through the community, I discovered small freelance and part-time opportunities that helped me gain real-world experience.",
    featured: false,
  },
  {
    id: 8,
    title: "Staying Updated with Internships & Government Jobs",
    author: "Neha Gupta",
    department: "Commerce",
    university: "Dr. B.R. Ambedkar National Institute of Technology, Jalandhar",
    date: "Jan 29, 2026",
    excerpt:
      "Regular updates about internships and government job resources helped me stay informed and explore more options.",
    featured: false,
  },
];
const BlogCard = ({ blog, index, featured = false }: { blog: typeof blogs[0]; index: number; featured?: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group glass rounded-2xl overflow-hidden border border-border/50 hover:border-accent/30 transition-all duration-500 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <div className={`p-6 ${featured ? "lg:p-8" : ""}`}>
        {/* Badge */}
        {featured && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 mb-4">
         
            <span className="text-xs text-gold font-medium">Latest Post</span>
          </div>
        )}

        {/* Title */}
        <h3 className={`font-display font-semibold text-foreground mb-3 group-hover:text-accent transition-colors duration-300 ${
          featured ? "text-2xl lg:text-3xl" : "text-xl"
        }`}>
          {blog.title}
        </h3>

        {/* Excerpt */}
        <p className={`text-muted-foreground mb-6 leading-relaxed ${featured ? "text-lg" : "text-sm"}`}>
          {blog.excerpt}
        </p>

        {/* Author info */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
              <User className="w-4 h-4 text-accent" />
            </div>
            <span className="text-foreground font-medium">{blog.author}</span>
          </div>
          <span className="text-border">•</span>
          <span>{blog.department}</span>
          <span className="text-border">•</span>
          <span>{blog.university}</span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{blog.date}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="group/btn text-accent hover:text-accent hover:bg-accent/10"
          >
            Read More
            <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
};

const BlogSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="blog" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={sectionRef}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold/30 mb-6"
          >
            <BookOpen className="w-4 h-4 text-gold" />
            <span className="text-sm text-muted-foreground">Student Voices</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          >
            Stories That{" "}
            <span className="text-gradient-gold">Inspire</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Real experiences shared by real students. Learn from their journeys, mistakes, and triumphs.
          </motion.p>
        </div>

        {/* Blog Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Featured blog (first one) */}
          <BlogCard blog={blogs[0]} index={0} featured />

          {/* Other blogs */}
          {blogs.slice(1).map((blog, index) => (
            <BlogCard key={blog.id} blog={blog} index={index + 1} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-gold/30 hover:border-gold/50 hover:bg-gold/5 px-8"
          >
            <a href="#submit-blog" className="flex items-center gap-2">
              Share Your Story
              <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
