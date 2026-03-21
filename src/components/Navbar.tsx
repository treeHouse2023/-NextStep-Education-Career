import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Why Us", href: "#why-us" },
  { name: "Community", href: "#community" },
  { name: "Blog", href: "#blog" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* ✅ LOGO (IMAGE BASED) */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative">
              <img
                src="/profile.jpg"   
                alt="NextStep Logo"
                className="w-10 h-10 rounded-lg object-cover"
              />
              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-40 blur-xl transition duration-500 bg-gradient-to-br from-accent to-primary" />
            </div>

            <div className="flex flex-col">
              <span className="font-display font-bold text-lg text-foreground">
                NextStep
              </span>
              <span className="text-[10px] text-muted-foreground tracking-wider uppercase">
                Education & Career
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-accent to-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button
              asChild
              className="relative overflow-hidden bg-gradient-to-r from-accent to-primary hover:from-primary hover:to-accent text-accent-foreground font-semibold px-6 transition-all duration-500 hover-glow-cyan"
            >
              <a href="#community">Join Community</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-foreground"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass-strong mt-4 mx-4 rounded-xl overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-foreground font-medium py-2 border-b border-border/50 last:border-0"
                >
                  {link.name}
                </motion.a>
              ))}
              <Button
                asChild
                className="mt-2 w-full bg-gradient-to-r from-accent to-primary hover:from-primary hover:to-accent text-accent-foreground font-semibold"
              >
                <a href="#community" onClick={() => setIsMobileMenuOpen(false)}>
                  Join Community
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;