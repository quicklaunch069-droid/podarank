import React from 'react';
import { 
  GraduationCap, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowUp, 
  Sparkles,
  Trophy,
  Compass
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
  onOpenAI: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenInquiry, onOpenAI }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-blue-950 text-blue-200 text-xs border-t border-amber-500/30">
      
      {/* Top CTA Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-blue-950 py-8 px-4 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-wider text-blue-950 bg-white/30 px-3 py-0.5 rounded-full">
              Begin Your Child's Journey with Podar
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-black mt-1">
              Admissions Open for Academic Session 2026-27
            </h3>
            <p className="text-xs text-blue-950 font-medium mt-1">
              Playgroup to Grade XII (Science & Commerce Streams) | CBSE Affiliation 430377
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenInquiry}
              className="px-6 py-3 rounded-xl bg-blue-950 hover:bg-blue-900 text-amber-300 font-bold text-xs shadow-lg transition-all cursor-pointer border border-amber-400/40"
            >
              Apply Online Now
            </button>
            <a
              href={`tel:${SCHOOL_INFO.contact.phoneAdmissions}`}
              className="px-5 py-3 rounded-xl bg-blue-950/20 hover:bg-blue-950/30 text-blue-950 font-bold text-xs backdrop-blur-xs transition-all flex items-center gap-1.5 border border-blue-950/40"
            >
              <Phone className="w-4 h-4" />
              <span>Call: {SCHOOL_INFO.contact.phoneAdmissions}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand & Trust Information (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 flex items-center justify-center text-blue-950 shadow-md">
                <div className="w-full h-full bg-blue-950 rounded-[9px] flex flex-col items-center justify-center p-1">
                  <span className="text-amber-400 font-serif font-extrabold text-xs">PWS</span>
                  <span className="text-[8px] text-amber-300 uppercase">Ankleshwar</span>
                </div>
              </div>
              <div>
                <h4 className="font-serif font-bold text-white text-base leading-none">PODAR WORLD SCHOOL</h4>
                <p className="text-[11px] text-amber-300 font-medium mt-1">Ankleshwar, Gujarat (CBSE 430377)</p>
              </div>
            </div>

            <p className="text-blue-200/90 leading-relaxed text-xs">
              Managed by the <strong>Saroj Ganesh Podar Trust</strong> as part of the esteemed Podar Education Network (Est. 1927). Committed to fostering intellectual curiosity, athletic vigour, and ethical integrity through the core values of <em>Adarsh, Satya, Ahimsa, and Seva</em>.
            </p>

            <div className="p-3.5 rounded-2xl bg-blue-900/60 border border-amber-400/30 text-[11px] space-y-1">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>CBSE Public Certification</span>
              </div>
              <p className="text-blue-200">
                Senior Secondary Affiliation No: <strong className="text-amber-300">430377</strong> | School Code: <strong className="text-amber-300">10373</strong>
              </p>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="font-serif font-bold text-amber-300 uppercase text-xs tracking-wider">Quick Navigation</h5>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'About & 1927 Heritage', id: 'about' },
                { label: 'Curriculum & PIC Pedagogy', id: 'curriculum' },
                { label: '3D Campus & Facilities', id: 'facilities' },
                { label: 'Admissions & Fee Estimator', id: 'admissions' },
                { label: 'Student Showcase & Hall of Fame', id: 'student-showcase' },
                { label: 'GPS Bus Routes & Safety', id: 'transport' },
                { label: 'Houses & Student Life', id: 'student-life' },
                { label: 'Mandatory CBSE Disclosure', id: 'disclosure' },
                { label: 'Notice Board & Events', id: 'notices' },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-amber-300 transition-colors cursor-pointer text-left flex items-center gap-1.5"
                  >
                    <span className="text-amber-400 opacity-60">›</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Timings (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <h5 className="font-serif font-bold text-amber-300 uppercase text-xs tracking-wider">Campus Coordinates</h5>
            
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-blue-100">
                  {SCHOOL_INFO.address.line1}, {SCHOOL_INFO.address.highway}, {SCHOOL_INFO.address.city}, {SCHOOL_INFO.address.district} - {SCHOOL_INFO.address.pincode}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-blue-100">Admissions: <strong className="text-amber-300">{SCHOOL_INFO.contact.phoneAdmissions}</strong> | General: {SCHOOL_INFO.contact.phoneGeneral}</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-blue-100">{SCHOOL_INFO.contact.emailGeneral} / {SCHOOL_INFO.contact.emailPrincipal}</span>
              </div>
            </div>

            {/* Social & Help */}
            <div className="pt-4 border-t border-blue-900 flex items-center justify-between">
              <span className="text-blue-300 text-[11px]">Podar Education Network</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenAI}
                  className="px-3 py-1.5 rounded-xl bg-amber-400 text-blue-950 text-[11px] font-bold shadow-md cursor-pointer hover:bg-amber-300 transition-colors"
                >
                  Podar Mitra AI
                </button>
                <button
                  onClick={scrollToTop}
                  className="p-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-amber-300 transition-colors cursor-pointer border border-amber-400/30"
                  title="Scroll to Top"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright and Legal Notice */}
        <div className="mt-12 pt-6 border-t border-blue-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-blue-300/80 text-[11px]">
          <div>
            © {new Date().getFullYear()} Podar World School, Ankleshwar. All Rights Reserved. CBSE Affiliation No: 430377.
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('disclosure')} className="hover:text-amber-300 underline underline-offset-2">
              Mandatory Public Disclosure
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('contact')} className="hover:text-amber-300 underline underline-offset-2">
              Admissions Policy & Location
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
};
