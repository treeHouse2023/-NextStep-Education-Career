import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, AlertCircle, FileText, User, Building, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const BlogSubmissionForm = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    department: "",
    university: "",
    topic: "",
    content: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = new FormData();

    form.append("access_key", "1ef5c2bb-348c-4c9d-a22d-1acb5ec90420");
    form.append("name", formData.name);
    form.append("department", formData.department);
    form.append("university", formData.university);
    form.append("topic", formData.topic);
    form.append("content", formData.content);

    form.append("subject", "New Blog Submission – NextStep");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Submitted Successfully 🚀",
          description: "Your blog will be reviewed soon.",
        });

        setFormData({
          name: "",
          department: "",
          university: "",
          topic: "",
          content: "",
        });
      } else {
        toast({
          title: "Submission Failed ❌",
          description: result.message || "Try again later.",
        });
      }
    } catch (error) {
      toast({
        title: "Network Error ⚠️",
        description: "Check your connection.",
      });
    }

    setIsSubmitting(false);
  };

  return (
    <section id="submit-blog" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={sectionRef}>
        <div className="max-w-2xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 mb-6">
              <FileText className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">Share Your Voice</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Submit Your <span className="text-gradient-cyan">Story</span>
            </h2>

            <p className="text-muted-foreground">
              Have an experience worth sharing? Write about it and inspire fellow students.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-strong rounded-3xl p-8 lg:p-10 border border-border/50"
          >
            <div className="space-y-6">

              {/* Name */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  Student Name
                </Label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter your full name"
                  className="bg-background/50 border-border/50 h-12"
                />
              </div>

              {/* Department & University */}
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  placeholder="Department"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                  className="bg-background/50 border-border/50 h-12"
                />
                <Input
                  placeholder="University"
                  value={formData.university}
                  onChange={(e) =>
                    setFormData({ ...formData, university: e.target.value })
                  }
                  className="bg-background/50 border-border/50 h-12"
                />
              </div>

              {/* Topic */}
              <Input
                placeholder="Blog Title"
                value={formData.topic}
                onChange={(e) =>
                  setFormData({ ...formData, topic: e.target.value })
                }
                className="bg-background/50 border-border/50 h-12"
              />

              {/* ✅ NEW TEXT AREA (MAIN BLOG CONTENT) */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  Write Your Blog
                </Label>
                <Textarea
                  rows={6}
                  placeholder="Write your full story here..."
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  className="bg-background/50 border-border/50"
                />
              </div>

              {/* Warning */}
              <div className="flex gap-2">
                <AlertCircle className="w-5 h-5 text-gold" />
                <p className="text-sm">
                  Only original content allowed.
                </p>
              </div>

              {/* Submit */}
              <Button type="submit" disabled={isSubmitting} className="w-full">
                <Send className="w-5 h-5 mr-2" />
                {isSubmitting ? "Submitting..." : "Submit Your Story"}
              </Button>

            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default BlogSubmissionForm;