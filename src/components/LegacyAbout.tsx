import React, { useState } from 'react';
import { 
  History, 
  Award, 
  Target, 
  Compass, 
  UserCheck, 
  ShieldCheck, 
  Quote, 
  CheckCircle,
  HeartHandshake,
  HelpingHand,
  Sparkles
} from 'lucide-react';
import { SCHOOL_INFO, FOUR_PILLARS, ASSET_IMAGES } from '../data/schoolData';

export const LegacyAbout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'legacy' | 'pillars' | 'principal' | 'vision'>('pillars');

  return (
    <section id="about" className="py-16 lg:py-20 bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white border-b border-amber-500/20 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-blue-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <History className="w-4 h-4 text-amber-400" />
            <span>97+ Years of Educational Legacy Since 1927</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Nurturing India's Future with <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
              The Four Pillars of Podar
            </span>
          </h2>
          <p className="text-blue-100/80 text-sm sm:text-base mt-4 leading-relaxed">
            Established in 1927 with Mahatma Gandhi as the first President of the Anandilal Podar Trust, the Podar Education Network upholds an unyielding commitment to moral character, scientific inquiry, universal compassion, and community service.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {[
            { id: 'pillars', label: 'The 4 Pillars of Podar', icon: ShieldCheck, highlight: true },
            { id: 'principal', label: "Principal's Desk", icon: UserCheck },
            { id: 'legacy', label: '97-Year Heritage (Est. 1927)', icon: History },
            { id: 'vision', label: 'Vision & Mission', icon: Target },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 font-extrabold border-amber-300 shadow-lg shadow-amber-500/20 scale-105'
                    : 'bg-blue-900/40 text-blue-200 hover:text-white hover:bg-blue-900/80 border-blue-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels */}
        <div className="bg-gradient-to-b from-blue-900/80 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-md">
          
          {/* TAB 1: THE FOUR PILLARS (Adarsh, Satya, Ahimsa, Seva) */}
          {activeTab === 'pillars' && (
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
                  Moral & Philosophical Foundation
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                  1. Adarsh • 2. Satya • 3. Ahimsa • 4. Seva
                </h3>
                <p className="text-xs sm:text-sm text-blue-200/90 mt-2 leading-relaxed">
                  These four cardinal values govern all student council responsibilities, classroom teaching, inter-house championships, and societal engagement at Podar World School Ankleshwar.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {FOUR_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.name}
                    className="bg-blue-950/80 border-2 border-amber-400/40 hover:border-amber-400 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 rounded-full blur-xl group-hover:bg-amber-400/15 transition-colors" />

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-9 h-9 rounded-xl bg-amber-400 text-blue-950 flex items-center justify-center font-bold text-sm shadow-md">
                          0{idx + 1}
                        </span>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-900/80 text-amber-300 border border-amber-400/30">
                          Pillar #{idx + 1}
                        </span>
                      </div>

                      <h4 className="text-xl font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
                        {pillar.name}
                      </h4>
                      <div className="text-xs font-semibold text-amber-400 mt-0.5">
                        {pillar.meaning}
                      </div>
                      <p className="text-xs italic text-blue-300 mt-2 font-medium">
                        "{pillar.slogan}"
                      </p>
                      <p className="text-xs text-blue-100/80 mt-3 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-blue-800/60 text-[11px] text-amber-300 font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      <span>Live House & Character Virtue</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: Principal's Desk */}
          {activeTab === 'principal' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 text-center lg:text-left">
                <div className="relative inline-block w-full max-w-md mx-auto">
                  <div className="rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-2xl bg-blue-950/80">
                    <img
                      src={ASSET_IMAGES.principalPortrait}
                      alt={SCHOOL_INFO.principal.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain block rounded-2xl"
                    />
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg border border-amber-300">
                    <span>Principal & Head of School</span>
                  </div>
                </div>
                <div className="mt-4 text-center lg:text-left">
                  <h4 className="text-xl font-serif font-bold text-white">{SCHOOL_INFO.principal.name}</h4>
                  <p className="text-xs text-amber-400 font-semibold mt-0.5">{SCHOOL_INFO.principal.qualifications}</p>
                  <p className="text-xs text-blue-200 mt-1">{SCHOOL_INFO.principal.experience}</p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <Quote className="w-4 h-4" />
                  <span>Principal's Welcome Address</span>
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-white leading-snug">
                  "Empowering Every Child to Learn with Joy, Think with Depth, and Lead with Compassion"
                </h3>
                <div className="p-6 rounded-2xl bg-blue-950/80 border border-amber-400/30 text-blue-100 text-sm leading-relaxed space-y-3.5 shadow-inner max-h-[460px] overflow-y-auto pr-3">
                  {SCHOOL_INFO.principal.message.split('\n\n').map((paragraph, pIdx) => (
                    <p key={pIdx} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-blue-300 pt-1">
                  <span className="flex items-center gap-1 text-amber-300">
                    ✉ Official Desk: {SCHOOL_INFO.contact.emailPrincipal}
                  </span>
                  <span className="font-semibold text-blue-200">Office Hours: 8:00 AM – 4:00 PM</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Network Heritage */}
          {activeTab === 'legacy' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-block text-amber-400 font-bold text-xs uppercase tracking-wider">
                  Established 1927 by Anandilal Podar Trust
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-snug">
                  A Century-Long Commitment to Academic Mastery
                </h3>
                <p className="text-blue-100/90 text-sm leading-relaxed">
                  The Podar story began in 1927 with a profound vision: to impart modern holistic education while grounding children in rich Indian heritage. Mahatma Gandhi served as the first President of the Anandilal Podar Trust, establishing the bedrock of integrity, discipline, and compassionate service that continues to guide every Podar institution today.
                </p>
                <p className="text-blue-100/90 text-sm leading-relaxed">
                  At <strong>Podar World School Ankleshwar (est. 2016)</strong>, we carry forward this revered tradition in Bharuch district with modern infrastructure, 3D technology-enabled learning, national-standard science labs, and comprehensive CBSE curricula from kindergarten to Grade XII.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="bg-blue-950/80 p-4 rounded-xl border border-amber-400/30 text-center">
                    <div className="text-xl font-black text-amber-400">1927</div>
                    <div className="text-xs font-bold text-white">Founding Year</div>
                    <div className="text-[11px] text-blue-300">Mahatma Gandhi as Trust President</div>
                  </div>
                  <div className="bg-blue-950/80 p-4 rounded-xl border border-amber-400/30 text-center">
                    <div className="text-xl font-black text-amber-400">200,000+</div>
                    <div className="text-xs font-bold text-white">Students Nationwide</div>
                    <div className="text-[11px] text-blue-300">Across 140+ Podar campuses</div>
                  </div>
                  <div className="bg-blue-950/80 p-4 rounded-xl border border-amber-400/30 text-center">
                    <div className="text-xl font-black text-amber-400">2016</div>
                    <div className="text-xs font-bold text-white">Ankleshwar Campus</div>
                    <div className="text-[11px] text-blue-300">CBSE Affiliation: 430377</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-400/60">
                  <img
                    src={ASSET_IMAGES.campusBuilding}
                    alt="Podar World School Ankleshwar"
                    referrerPolicy="no-referrer"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4 bg-blue-950 text-white border-t border-amber-400/30">
                    <div className="text-xs font-bold text-amber-400">Podar Innovation Center (PIC)</div>
                    <div className="text-xs text-blue-200 mt-1 leading-relaxed">
                      Centrally driven pedagogy, master teacher training, and 3D curriculum innovation across all Podar institutions.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Vision & Mission */}
          {activeTab === 'vision' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-950/80 p-6 sm:p-8 rounded-2xl border-2 border-amber-400/40 shadow-xl space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-400 text-blue-950 flex items-center justify-center font-bold shadow-md">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">Our Vision</h3>
                <p className="text-blue-100/90 text-sm leading-relaxed">
                  To be an institution of global educational excellence that shapes independent thinkers, ethically sound leaders, and compassionate citizens equipped to innovate, collaborate, and thrive in an ever-changing world.
                </p>
                <div className="space-y-2.5 pt-2 text-xs text-blue-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Holistic personality development through academics, 3D STEM & arts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Fostering scientific temper, empirical curiosity, and critical thinking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Environmental consciousness & active social responsibility (Seva)</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-950/80 p-6 sm:p-8 rounded-2xl border-2 border-amber-400/40 shadow-xl space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-400 text-blue-950 flex items-center justify-center font-bold shadow-md">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">Our Mission</h3>
                <p className="text-blue-100/90 text-sm leading-relaxed">
                  To provide a stimulating and safe learning sanctuary that blends advanced 21st-century educational technology, robust CBSE academic rigor, physical wellness, and timeless moral values.
                </p>
                <div className="space-y-2.5 pt-2 text-xs text-blue-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Experiential learning through Podar Innovation Center (PIC) modules</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Zero tolerance for discrimination with inclusive classroom care</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Transparent parent partnerships and open communication</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
