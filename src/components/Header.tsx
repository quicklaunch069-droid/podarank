import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  Menu, 
  X, 
  GraduationCap, 
  Bot, 
  ShieldCheck,
  Compass,
  Trophy,
  Award
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
  onOpenAI: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenInquiry,
  onOpenAI
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'About & 4 Pillars' },
    { id: 'curriculum', label: 'Academics & PIC' },
    { id: 'tour', label: '360° Campus Tour' },
    { id: 'student-showcase', label: 'Student Showcase', icon: Trophy, special: true },
    { id: 'admissions', label: 'Admissions & Forms', highlight: true },
    { id: 'transport', label: 'Safe Bus Routes' },
    { id: 'student-life', label: 'Houses & Life' },
    { id: 'disclosure', label: 'CBSE Disclosure' },
    { id: 'contact', label: 'Contact & Visit' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Banner Bar - Royal Midnight Navy with Radiant Gold Highlights */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-950 to-blue-950 text-blue-100 text-xs py-2 px-4 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          {/* Left: Affiliation & Heritage */}
          <div className="flex items-center flex-wrap gap-x-4 gap-y-1 justify-center md:justify-start">
            <span className="flex items-center gap-1.5 text-amber-400 font-bold tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              CBSE Affiliation: {SCHOOL_INFO.affiliationNo}
            </span>
            <span className="text-amber-500/40">|</span>
            <span className="text-blue-200">School Code: {SCHOOL_INFO.schoolCode}</span>
            <span className="text-amber-500/40 hidden sm:inline">|</span>
            <span className="text-amber-300 font-semibold hidden sm:inline-flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Admissions Open 2026-27 (Pre-Primary to Grade XII)
            </span>
          </div>

          {/* Right: Hotline & AI Assistant */}
          <div className="flex items-center gap-4 text-blue-200 flex-wrap justify-center">
            <a 
              href={`tel:${SCHOOL_INFO.contact.phoneAdmissions}`} 
              className="flex items-center gap-1 text-amber-300 hover:text-amber-200 transition-colors font-medium"
            >
              <Phone className="w-3 h-3 text-amber-400" />
              <span>{SCHOOL_INFO.contact.phoneAdmissions}</span>
            </a>
            <span className="text-blue-800 hidden sm:inline">•</span>
            <a 
              href={`mailto:${SCHOOL_INFO.contact.emailGeneral}`} 
              className="hidden lg:flex items-center gap-1 hover:text-amber-300 transition-colors"
            >
              <Mail className="w-3 h-3 text-amber-400" />
              <span>{SCHOOL_INFO.contact.emailGeneral}</span>
            </a>
            <button 
              onClick={onOpenAI}
              className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/50 text-amber-300 hover:text-blue-950 hover:bg-amber-400 transition-all cursor-pointer text-xs font-semibold shadow-xs"
            >
              <Bot className="w-3.5 h-3.5 text-amber-400 group-hover:text-blue-950" />
              <span>Podar AI Counselor</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar - Prestigious Royal Blue & Gold */}
      <nav className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-blue-950/95 backdrop-blur-md shadow-xl py-2.5 border-b border-amber-500/30' 
          : 'bg-blue-950 py-3.5 border-b border-blue-900'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Identity */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 p-0.5 shadow-lg flex items-center justify-center text-white">
              <div className="w-full h-full bg-blue-950 rounded-[10px] flex flex-col items-center justify-center p-1 border border-amber-400/30">
                <span className="text-amber-400 font-extrabold text-sm tracking-wider leading-none">PWS</span>
                <span className="text-[8.5px] text-amber-200 tracking-tighter uppercase font-semibold">Ankleshwar</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-extrabold text-white text-base sm:text-lg leading-tight tracking-tight group-hover:text-amber-300 transition-colors">
                  PODAR WORLD SCHOOL
                </h1>
                <span className="hidden md:inline-flex px-2 py-0.5 text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40 rounded-md">
                  ANKLESHWAR
                </span>
              </div>
              <p className="text-[11px] text-blue-200 font-medium leading-none mt-0.5 flex items-center gap-1.5">
                <span>CBSE Affiliated Senior Secondary</span>
                <span className="text-amber-400 font-bold">•</span>
                <span className="text-amber-300">Est. 1927 Heritage</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                  activeSection === link.id
                    ? 'bg-amber-400 text-blue-950 font-bold shadow-md shadow-amber-500/20'
                    : link.special
                    ? 'text-amber-300 hover:text-blue-950 hover:bg-amber-400 font-bold border border-amber-400/40'
                    : link.highlight
                    ? 'text-amber-400 hover:bg-amber-400/20 font-bold'
                    : 'text-blue-100 hover:text-white hover:bg-blue-900/60'
                }`}
              >
                {link.icon && <link.icon className="w-3.5 h-3.5 text-amber-400" />}
                <span>{link.label}</span>
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={() => handleNavClick('tour')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-amber-300 bg-blue-900/80 hover:bg-blue-900 border border-amber-400/40 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span>Campus Tour</span>
            </button>
            <button
              onClick={onOpenInquiry}
              className="px-4 py-1.5 rounded-lg text-xs font-bold text-blue-950 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:brightness-110 shadow-lg shadow-amber-500/20 transition-all flex items-center gap-1.5 cursor-pointer border border-amber-300"
            >
              <GraduationCap className="w-4 h-4 text-blue-950" />
              <span>Online Admissions</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={onOpenAI}
              className="p-2 rounded-lg bg-blue-900 text-amber-300 sm:hidden flex items-center justify-center border border-amber-400/30"
              title="Podar AI Counselor"
            >
              <Bot className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-blue-100 hover:bg-blue-900 focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-amber-400" /> : <Menu className="w-6 h-6 text-amber-400" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-blue-950 border-t border-amber-500/30 px-4 pt-3 pb-6 space-y-2 shadow-2xl">
            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-between ${
                    activeSection === link.id
                      ? 'bg-amber-400 text-blue-950 font-bold'
                      : link.highlight
                      ? 'text-amber-300 bg-amber-500/10 border border-amber-400/30'
                      : 'text-blue-100 hover:bg-blue-900/60'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {link.icon && <link.icon className="w-4 h-4 text-amber-400" />}
                    <span>{link.label}</span>
                  </span>
                  {link.highlight && (
                    <span className="text-[10px] uppercase font-bold tracking-wider bg-amber-400 text-blue-950 px-2 py-0.5 rounded-full">
                      Open
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-blue-900 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenInquiry();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-xl text-sm font-bold text-blue-950 bg-gradient-to-r from-amber-400 to-amber-500 text-center shadow-lg flex items-center justify-center gap-2"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Apply for Admission 2026-27</span>
              </button>
              <button
                onClick={() => {
                  onOpenAI();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-amber-300 bg-blue-900 hover:bg-blue-850 text-center flex items-center justify-center gap-2 border border-amber-400/40"
              >
                <Bot className="w-4 h-4 text-amber-400" />
                <span>Ask Podar AI Counselor</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
