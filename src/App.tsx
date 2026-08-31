import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Phone, 
  MessageCircle, 
  GraduationCap, 
  Compass, 
  Calendar, 
  ShieldCheck, 
  Sparkles,
  ArrowUp
} from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegacyAbout } from './components/LegacyAbout';
import { CurriculumExplorer } from './components/CurriculumExplorer';
import { VirtualCampusTour } from './components/VirtualCampusTour';
import { StudentShowcase } from './components/StudentShowcase';
import { AdmissionsHub } from './components/AdmissionsHub';
import { TransportRouteFinder } from './components/TransportRouteFinder';
import { StudentLifeAndHouses } from './components/StudentLifeAndHouses';
import { PublicDisclosure } from './components/PublicDisclosure';
import { ParentPortalNotices } from './components/ParentPortalNotices';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PodarAIAssistant } from './components/PodarAIAssistant';
import { QuickInquiryModal } from './components/QuickInquiryModal';
import { FeedbackChatbot } from './components/FeedbackChatbot';
import { SCHOOL_INFO } from './data/schoolData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [isAIOpen, setIsAIOpen] = useState<boolean>(false);
  const [showFloatingBar, setShowFloatingBar] = useState<boolean>(false);

  // Track active scroll section
  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingBar(window.scrollY > 350);

      const sectionIds = [
        'hero',
        'about',
        'curriculum',
        'facilities',
        'student-showcase',
        'admissions',
        'transport',
        'student-life',
        'disclosure',
        'notices',
        'contact'
      ];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (sectionId === 'tour') {
      const el = document.getElementById('facilities');
      el?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-amber-400 selection:text-blue-950">
      
      {/* Sticky Header */}
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenInquiry={() => setIsInquiryOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onNavigate={handleNavigate}
          onOpenInquiry={() => setIsInquiryOpen(true)}
          onOpenAI={() => setIsAIOpen(true)}
        />

        <LegacyAbout />

        <CurriculumExplorer
          onOpenInquiry={() => setIsInquiryOpen(true)}
        />

        <VirtualCampusTour
          onOpenInquiry={() => setIsInquiryOpen(true)}
        />

        <StudentShowcase
          onOpenInquiry={() => setIsInquiryOpen(true)}
        />

        <AdmissionsHub />

        <TransportRouteFinder />

        <StudentLifeAndHouses />

        <PublicDisclosure />

        <ParentPortalNotices />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenInquiry={() => setIsInquiryOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
      />

      {/* Floating Action Controls on Bottom Right (AI Assistant & Fast Apply) */}
      {showFloatingBar && (
        <div className="fixed bottom-24 sm:bottom-6 right-6 z-40 flex flex-col items-end gap-2.5 animate-in fade-in slide-in-from-bottom-4 duration-300">
          
          {/* Quick Apply Floating Button */}
          <button
            onClick={() => setIsInquiryOpen(true)}
            className="px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-blue-950 font-bold text-xs shadow-xl flex items-center gap-2 transition-all hover:scale-105 cursor-pointer border border-amber-300"
            title="Apply Online"
          >
            <GraduationCap className="w-4 h-4 text-blue-950" />
            <span className="hidden sm:inline">Apply 2026-27</span>
          </button>

          {/* AI Mitra Floating Assistant Trigger */}
          <button
            onClick={() => setIsAIOpen(true)}
            className="p-3.5 rounded-full bg-blue-950 hover:bg-blue-900 text-amber-400 font-bold shadow-2xl border-2 border-amber-400 flex items-center justify-center transition-all hover:scale-110 cursor-pointer group relative"
            title="Podar Mitra AI Counselor"
            aria-label="Podar Mitra AI Counselor"
          >
            <Bot className="w-6 h-6 animate-pulse text-amber-400 group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-blue-950"></span>
          </button>
        </div>
      )}

      {/* Floating Call & WhatsApp Action for Mobile (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2">
        <a
          href={`tel:${SCHOOL_INFO.contact.phoneAdmissions}`}
          className="p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl flex items-center justify-center transition-all hover:scale-105 border-2 border-emerald-300"
          title="Call School Admissions Desk"
          aria-label="Call Admissions Desk"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>

      {/* Interactive Feedback & Grievance Chatbot */}
      <FeedbackChatbot />

      {/* Modals */}
      <PodarAIAssistant
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        onNavigate={handleNavigate}
        onOpenInquiry={() => {
          setIsAIOpen(false);
          setIsInquiryOpen(true);
        }}
      />

      <QuickInquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />

    </div>
  );
}
