"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Our Team", href: "#team" },
    { name: "Vibe", href: "#vibe" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300 bg-background py-4 shadow-sm">
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 relative z-50">
          <Image
            src="/logo.png"
            alt="Signatures Hair and Beauty Logo"
            width={300}
            height={300}
            className="w-36 md:w-56 h-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm tracking-wide uppercase transition-colors text-foreground/80 hover:text-accent"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#book"
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium tracking-wide hover:bg-accent transition-colors"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden relative z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-foreground" />
          ) : (
            <Menu className="w-6 h-6 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center gap-8 px-6"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-serif text-foreground hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#book"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg w-full max-w-xs text-center font-medium tracking-wide"
          >
            Book Now
          </Link>
        </motion.div>
      )}
    </header>
  );
}
