/* eslint-disable */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À Propos" },
  { href: "/actualites", label: "Actualités" },
  { href: "/carrieres", label: "Carrières" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-white"} border-b border-slate-200 font-montserrat antialiased`}>
      <div className="flex justify-between items-center h-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center">
          <img 
            src="/logo-techserv.png" 
            alt="Logo TechServ Congo - Ingénierie et Services Techniques" 
            className="h-12 md:h-16 w-auto object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {links.map((link) => (
            <Link 
              key={link.href}
              href={link.href}
              className={`font-medium transition-colors duration-200 pb-1 ${
                pathname === link.href 
                  ? "text-tech-orange font-semibold border-b-2 border-tech-orange" 
                  : "text-slate-600 hover:text-tech-orange border-b-2 border-transparent"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex space-x-4 text-primary items-center mr-2">
            <a href="tel:+242810000000" className="hover:text-tech-orange hover:scale-110 transition-all duration-200" title="Appeler TechServ">
              <Icon icon="solar:phone-linear" className="w-6 h-6" />
            </a>
            <a href="mailto:contact@techservcongo.com" className="hover:text-tech-orange hover:scale-110 transition-all duration-200" title="Envoyer un email">
              <Icon icon="solar:letter-linear" className="w-6 h-6" />
            </a>
          </div>
          <Link 
            href="/contact" 
            className="bg-tech-orange text-white px-6 py-2.5 rounded-[4px] font-bold active:scale-95 transition-all hover:bg-[#D1661D] hover:shadow-lg shadow-tech-orange/20 text-sm uppercase tracking-wider"
          >
            Demander un devis
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Icon icon={isMobileMenuOpen ? "solar:close-circle-linear" : "solar:hamburger-menu-linear"} className="w-8 h-8" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 absolute w-full left-0 py-6 px-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-300">
          {links.map((link) => (
            <Link 
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block text-lg font-medium transition-colors duration-200 ${
                pathname === link.href ? "text-tech-orange font-bold" : "text-slate-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-6 flex space-x-6 border-t border-slate-100">
            <a href="tel:+242810000000" className="flex items-center gap-3 text-primary hover:text-tech-orange transition-colors">
              <Icon icon="solar:phone-linear" className="w-6 h-6" />
              <span className="text-sm font-bold">+242 81 000 0000</span>
            </a>
            <a href="mailto:contact@techservcongo.com" className="flex items-center gap-3 text-primary hover:text-tech-orange transition-colors">
              <Icon icon="solar:letter-linear" className="w-6 h-6" />
              <span className="text-sm font-bold">Email</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
