import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { MagneticButton } from "./MagneticButton";
import { ChevronDown, Phone, Menu, X } from "lucide-react";
import { cn } from "../lib/utils";
import { publicAssetUrl } from "@/lib/publicAssetUrl";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const servicesLinks = [
    { name: "Personal Credit", href: "/services/personal-credit-repair" },
    { name: "Business Credit", href: "/services/business-credit" },
    { name: "Business Funding", href: "/services/business-funding" },
    { name: "Credit Education", href: "/services/credit-education" },
  ];

  const resourcesLinks = [
    { name: "Blog", href: "/blog" },
    { name: "FAQs", href: "/faq" },
    { name: "Free Guide", href: "/resources/free-guide" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 relative z-50">
            <img 
              src={publicAssetUrl("logo.png")} 
              alt="Your Credit Guy" 
              className="h-14 w-auto transition-all duration-300"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link 
              to="/" 
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-blue",
                isScrolled ? "text-gray-600" : "text-gray-300"
              )}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={cn(
                "flex items-center gap-1 text-sm font-medium transition-colors hover:text-brand-blue py-2",
                isScrolled ? "text-gray-600" : "text-gray-300"
              )}>
                Services <ChevronDown className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {activeDropdown === 'services' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 overflow-hidden"
                  >
                    {servicesLinks.map((link) => (
                      <Link 
                        key={link.name} 
                        to={link.href}
                        className="block px-4 py-3 text-sm text-gray-600 hover:text-brand-blue hover:bg-blue-50 rounded-xl transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link 
              to="/how-it-works" 
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-blue",
                isScrolled ? "text-gray-600" : "text-gray-300"
              )}
            >
              How It Works
            </Link>

            <Link 
              to="/about" 
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-blue",
                isScrolled ? "text-gray-600" : "text-gray-300"
              )}
            >
              About
            </Link>

            {/* Resources Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('resources')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={cn(
                "flex items-center gap-1 text-sm font-medium transition-colors hover:text-brand-blue py-2",
                isScrolled ? "text-gray-600" : "text-gray-300"
              )}>
                Resources <ChevronDown className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {activeDropdown === 'resources' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 overflow-hidden"
                  >
                    {resourcesLinks.map((link) => (
                      <Link 
                        key={link.name} 
                        to={link.href}
                        className="block px-4 py-3 text-sm text-gray-600 hover:text-brand-blue hover:bg-blue-50 rounded-xl transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link 
              to="/contact" 
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-blue",
                isScrolled ? "text-gray-600" : "text-gray-300"
              )}
            >
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <a 
              href="tel:8001234567" 
              className={cn(
                "flex items-center gap-2 text-sm font-bold transition-colors hover:text-brand-blue",
                isScrolled ? "text-brand-black" : "text-white"
              )}
            >
              <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                <Phone className="w-4 h-4" />
              </div>
              (800) 123-4567
            </a>
            <Link to="/assessment">
              <MagneticButton variant={isScrolled ? "primary" : "outline"} className="py-2.5 px-6">
                Get Started
              </MagneticButton>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden relative z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-brand-black" />
            ) : (
              <Menu className={cn("w-6 h-6", isScrolled ? "text-brand-black" : "text-white")} />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-brand-dark/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white shadow-2xl overflow-y-auto pt-24 pb-8 px-6 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-6 flex-1">
                <Link to="/" className="text-xl font-bold font-display text-brand-black" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                
                <div>
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Services</div>
                  <div className="flex flex-col gap-4 pl-4 border-l-2 border-gray-100">
                    {servicesLinks.map(link => (
                      <Link key={link.name} to={link.href} className="text-lg font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link to="/how-it-works" className="text-xl font-bold font-display text-brand-black" onClick={() => setMobileMenuOpen(false)}>How It Works</Link>
                <Link to="/about" className="text-xl font-bold font-display text-brand-black" onClick={() => setMobileMenuOpen(false)}>About</Link>
                
                <div>
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Resources</div>
                  <div className="flex flex-col gap-4 pl-4 border-l-2 border-gray-100">
                    {resourcesLinks.map(link => (
                      <Link key={link.name} to={link.href} className="text-lg font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link to="/contact" className="text-xl font-bold font-display text-brand-black" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col gap-4">
                <a href="tel:8001234567" className="flex items-center justify-center gap-2 text-lg font-bold text-brand-black py-4 rounded-xl bg-gray-50">
                  <Phone className="w-5 h-5 text-brand-blue" />
                  (800) 123-4567
                </a>
                <Link to="/assessment" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full py-4 rounded-xl bg-brand-blue text-white font-bold text-lg hover:bg-blue-700 transition-colors">
                    Get Started
                  </button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
