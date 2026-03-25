import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Series", href: "/series" },
    { label: "Contact", href: "/contact" },
  ];

  // Force dark nav if not on home/series (e.g. contact page) where there might not be a hero
  const isDarkPage = location === "/contact";
  const navBg = isScrolled || isDarkPage || mobileMenuOpen ? "bg-primary text-white" : "bg-transparent text-white";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500",
          navBg,
          (isScrolled || isDarkPage) ? "py-4 shadow-sm" : "py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link 
            href="/" 
            className="text-2xl font-display tracking-[0.3em] font-medium hover:opacity-80 transition-opacity"
          >
            SOLERA
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm uppercase tracking-widest transition-all duration-300 hover:opacity-100",
                  location === link.href ? "opacity-100 font-medium" : "opacity-60"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div 
        className={cn(
          "fixed inset-0 bg-primary z-40 flex flex-col justify-center items-center transition-all duration-500",
          mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        )}
      >
        <nav className="flex flex-col items-center space-y-8 text-white">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-2xl font-display tracking-widest transition-opacity",
                location === link.href ? "opacity-100" : "opacity-60"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
