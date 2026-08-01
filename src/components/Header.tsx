import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Diseases", path: "/diseases" },
  { label: "Blog", path: "/blog" },
  { label: "Q&A", path: "/faq" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong shadow-card py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl overflow-hidden flex items-center justify-center">
            <img src="/ChatGPT Image May 24, 2026, 09_56_32 PM.png" alt="Dr. Waheed Ashraf Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="font-heading font-bold text-black text-lg leading-none block">
              Dr. Waheed Ashraf
            </span>
            <span className="text-xs text-black/70">Consultant Cardiologist</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                location.pathname === link.path
                  ? "bg-black/10 text-black font-bold"
                  : "text-black/70 hover:text-black hover:bg-black/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher />
          <a href="tel:+923001234567">
            <Button variant="outline" size="sm" className="rounded-xl gap-2">
              <Phone className="w-4 h-4" /> Call Now
            </Button>
          </a>
          <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer">
            <Button size="sm" className="rounded-xl gradient-hero border-0 text-primary-foreground hover:opacity-90 transition-opacity">
              Book Appointment
            </Button>
          </a>
        </div>

        <button
          className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-strong border-t border-border"
          >
            <div className="container py-4 flex flex-col gap-3">
              <LanguageSwitcher />
              <div className="h-px bg-border" />
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? "bg-black/10 text-black font-bold"
                      : "text-black/70 hover:bg-black/5 hover:text-black"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a href="https://wa.link/izr3cv" target="_blank" rel="noopener noreferrer" className="mt-2 block">
                <Button className="w-full rounded-xl gradient-hero border-0 text-primary-foreground">
                  Book Appointment
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
