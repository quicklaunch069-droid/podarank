import React, { useState } from 'react';
import { 
  GraduationCap, 
  Compass, 
  Calculator, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Trophy,
  Award,
  MapPin,
  Bot,
  Flame,
  HeartHandshake
} from 'lucide-react';
import { SCHOOL_INFO, QUICK_STATS, FOUR_PILLARS, ASSET_IMAGES } from '../data/schoolData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
  onOpenAI: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenInquiry, onOpenAI }) => {
  const [selectedAge, setSelectedAge] = useState<string>('5');
  const [eligibilityResult, setEligibilityResult] = useState<string | null>(null);

  const handleCheckEligibility = (ageStr: string) => {
    setSelectedAge(ageStr);
    const age = parseFloat(ageStr);
    if (isNaN(age)) return;

    if (age >= 2 && age < 3) {
      setEligibilityResult("Eligible for: Podar Jumbo Kids - Playgroup");
    } else if (age >= 3 && age < 4) {
      setEligibilityResult("Eligible for: Podar Jumbo Kids - Nursery");
    } else if (age >= 4 && age < 5) {
      setEligibilityResult("Eligible for: Junior KG");
    } else if (age >= 5 && age < 6) {
      setEligibilityResult("Eligible for: Senior KG");
    } else if (age >= 6 && age <= 10) {
      setEligibilityResult(`Eligible for: Primary School (Grade ${Math.floor(age - 5)})`);
    } else if (age > 10 && age <= 13) {
      setEligibilityResult(`Eligible for: Middle School (Grade ${Math.floor(age - 5)})`);
    } else if (age > 13 && age <= 15) {
      setEligibilityResult(`Eligible for: Secondary School (Grade ${Math.min(10, Math.floor(age - 5))})`);
    } else if (age > 15 && age <= 18) {
      setEligibilityResult("Eligible for: Senior Secondary (Grade XI/XII Science or Commerce)");
    } else {
      setEligibilityResult("Please contact admission desk for customized guidance.");
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white pt-8 pb-16 lg:pb-24 border-b border-amber-500/20">
      {/* Background Graphic Accents & Golden Radiant Glows */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Badges & Announcement Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/50 text-amber-300 text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Admissions Open 2026-27 | Playgroup to Grade XII (Science & Commerce)</span>
          </div>

          <div className="flex items-center gap-3 text-xs text-blue-200">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              NH-8, Near Rajpipla Cross Road, Ankleshwar
            </span>
          </div>
        </div>

        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Four Pillars & Value Props */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-900/60 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <span>Podar Education Network • Est. 1927 Heritage</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight tracking-tight">
                Inspiring Young Minds, <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
                  Transforming Lives
                </span> in Ankleshwar
              </h1>
              <p className="text-blue-100/90 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                Podar World School Ankleshwar (CBSE Affiliation No. 430377) integrates 97+ years of educational prestige with 3D digital classrooms, augmented STEM labs, state-of-the-art sports facilities, and the foundational pillars of <span className="text-amber-300 font-semibold">Adarsh, Satya, Ahimsa, and Seva</span>.
              </p>
            </div>

            {/* The Four Pillars Interactive Mini Bar */}
            <div className="bg-blue-900/50 border border-amber-400/40 rounded-2xl p-4 shadow-lg">
              <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                <span>The Four Pillars of Podar Education</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {FOUR_PILLARS.map((pillar) => (
                  <div
                    key={pillar.name}
                    className="bg-blue-950/80 border border-blue-700/60 hover:border-amber-400 rounded-xl p-2.5 transition-all text-center group cursor-pointer"
                    onClick={() => onNavigate('about')}
                  >
                    <div className="text-xs font-bold text-amber-300 group-hover:text-amber-200">
                      {pillar.name}
                    </div>
                    <div className="text-[10px] text-blue-200 line-clamp-1 mt-0.5">
                      {pillar.meaning}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Value Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-blue-100 font-medium">3D Tech & Augmented Reality (AR) Classrooms</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-blue-100 font-medium">100% Transparent Admissions — Zero Donations</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-blue-100 font-medium">Senior Secondary Science (PCM/PCB) & Commerce</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-blue-100 font-medium">Safe GPS & CCTV Buses across Ankleshwar & Bharuch</span>
              </div>
            </div>

            {/* Main Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onOpenInquiry}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-blue-950 font-bold text-sm sm:text-base shadow-xl shadow-amber-500/20 hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer border border-amber-300"
              >
                <GraduationCap className="w-5 h-5 text-blue-950" />
                <span>Apply for Admission 2026-27</span>
                <ArrowRight className="w-4 h-4 text-blue-950" />
              </button>

              <button
                onClick={() => onNavigate('student-showcase')}
                className="px-5 py-3 rounded-xl bg-blue-900/80 hover:bg-blue-800 border border-amber-400/50 text-amber-300 font-bold text-sm sm:text-base transition-all flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>Student Showcase</span>
              </button>

              <button
                onClick={() => onNavigate('tour')}
                className="px-4 py-3 rounded-xl bg-blue-950 hover:bg-blue-900 border border-blue-700 text-blue-200 font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-amber-400" />
                <span>360° Virtual Tour</span>
              </button>
            </div>

          </div>

          {/* Right Column: Campus Visual & Eligibility Checker */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Campus Exterior Image Card */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-2xl group">
              <img
                src={ASSET_IMAGES.campusBuilding}
                alt="Podar World School Ankleshwar Campus Building"
                referrerPolicy="no-referrer"
                className="w-full h-48 sm:h-52 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/40 to-transparent flex items-end p-4">
                <div className="w-full flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-blue-950 bg-amber-400 px-2 py-0.5 rounded shadow">
                      Ankleshwar Campus
                    </span>
                    <p className="text-xs font-bold text-white mt-1">
                      Sprawling Infrastructure on NH-8 Expressway Link
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('tour')}
                    className="px-3 py-1 bg-amber-400 text-blue-950 text-xs font-bold rounded-lg hover:brightness-110 transition-colors shrink-0 shadow"
                  >
                    Take 360° Tour
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Interactive Age & Grade Eligibility Checker Card */}
            <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border border-amber-400/40 rounded-2xl p-5 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-blue-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-amber-400" />
                  <h3 className="text-white font-serif font-bold text-base">Admission Eligibility Checker</h3>
                </div>
                <span className="text-[11px] font-bold text-blue-950 bg-amber-400 px-2.5 py-0.5 rounded-full shadow-xs">
                  Session 2026-27
                </span>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-blue-200 mb-1.5">
                    Select your child's age (as of June 2026):
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {['3', '4', '5', '6', '7', '10', '12', '14', '15', '16'].map((age) => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => handleCheckEligibility(age)}
                        className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          selectedAge === age
                            ? 'bg-amber-400 text-blue-950 shadow-md font-extrabold scale-105'
                            : 'bg-blue-950/80 text-blue-200 hover:bg-blue-800 hover:text-white border border-blue-800'
                        }`}
                      >
                        {age} Yrs
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-950 border border-amber-400/30 shadow-inner">
                  <div className="text-xs text-blue-300 font-medium">Recommended Class:</div>
                  <div className="text-sm font-bold text-amber-300 mt-0.5">
                    {eligibilityResult || "Eligible for: Senior KG / Grade 1 (Age 5-6)"}
                  </div>
                  <div className="text-[11px] text-blue-200 mt-1 flex items-center justify-between">
                    <span>Curriculum: CBSE (English Medium)</span>
                    <button 
                      onClick={() => onNavigate('admissions')} 
                      className="text-amber-400 hover:underline font-semibold cursor-pointer"
                    >
                      Download Forms →
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => onNavigate('transport')}
                    className="py-2 px-3 rounded-xl bg-blue-950 hover:bg-blue-900 text-xs font-semibold text-blue-100 text-center transition-colors border border-blue-800 cursor-pointer"
                  >
                    🚌 Bus Route Finder
                  </button>
                  <button
                    onClick={() => onNavigate('disclosure')}
                    className="py-2 px-3 rounded-xl bg-blue-950 hover:bg-blue-900 text-xs font-semibold text-blue-100 text-center transition-colors border border-blue-800 cursor-pointer"
                  >
                    📋 CBSE Disclosure
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Verified Quick Stats Bar - High Contrast Golden Accents */}
        <div className="mt-12 pt-8 border-t border-blue-800/80 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {QUICK_STATS.map((stat, idx) => (
            <div key={idx} className="bg-blue-900/40 border border-amber-400/30 rounded-xl p-3.5 text-center hover:border-amber-400 transition-colors">
              <div className="text-xl sm:text-2xl font-black text-amber-400 tracking-tight">
                {stat.value} <span className="text-xs font-semibold text-blue-200">{stat.suffix}</span>
              </div>
              <div className="text-xs font-bold text-white mt-0.5">{stat.label}</div>
              <div className="text-[11px] text-blue-200/80 mt-0.5 leading-tight">{stat.desc}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
