import React, { useState } from 'react';
import { 
  BookOpen, 
  Layers, 
  Sparkles, 
  Cpu, 
  Award, 
  Coins, 
  Music, 
  CheckCircle2, 
  ArrowRight,
  Eye
} from 'lucide-react';
import { CURRICULUM_LEVELS } from '../data/schoolData';

interface CurriculumExplorerProps {
  onOpenInquiry: () => void;
}

export const CurriculumExplorer: React.FC<CurriculumExplorerProps> = ({ onOpenInquiry }) => {
  const [selectedLevelId, setSelectedLevelId] = useState<string>('primary-school');
  const activeLevel = CURRICULUM_LEVELS.find((l) => l.id === selectedLevelId) || CURRICULUM_LEVELS[0];

  const innovationPillars = [
    {
      title: "3D Visual Technology & AR",
      desc: "Complex scientific & mathematical concepts brought to life using 3D simulations and Augmented Reality headsets.",
      icon: Eye,
    },
    {
      title: "AI & Computational Coding",
      desc: "Hands-on Python, Scratch, robotics, and algorithmic problem-solving integrated from Grade 3 onwards.",
      icon: Cpu,
    },
    {
      title: "Money Smart School Certified",
      desc: "Financial literacy modules teaching budgeting, savings, digital currency awareness, and entrepreneurship.",
      icon: Coins,
    },
    {
      title: "Symphony Performing Arts & Sports",
      desc: "Holistic integration of Indian classical & western music, drama, fine arts, yoga, and certified sports coaching.",
      icon: Music,
    }
  ];

  return (
    <section id="curriculum" className="py-16 lg:py-20 bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Podar Innovation Center (PIC) Curriculum</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Comprehensive CBSE Curriculum & <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
              21st Century Experiential Learning
            </span>
          </h2>
          <p className="text-blue-100/80 text-sm sm:text-base mt-4 leading-relaxed">
            Central Board of Secondary Education (CBSE) academic rigor seamlessly combined with child-centric pedagogical breakthroughs from the Podar Innovation Center.
          </p>
        </div>

        {/* 4 PIC Innovation Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {innovationPillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="p-5 rounded-2xl border border-amber-400/30 bg-blue-950/80 hover:border-amber-400 shadow-xl space-y-3 transition-all">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold shadow-md">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-white text-sm">{p.title}</h4>
                </div>
                <p className="text-xs text-blue-200/90 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Grade-by-Grade Interactive Explorer */}
        <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-md">
          
          {/* Level Switcher Pills */}
          <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-blue-800">
            {CURRICULUM_LEVELS.map((level) => (
              <button
                key={level.id}
                onClick={() => setSelectedLevelId(level.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  selectedLevelId === level.id
                    ? 'bg-amber-400 text-blue-950 font-extrabold border-amber-300 shadow-md shadow-amber-500/20 scale-105'
                    : 'bg-blue-950/80 text-blue-200 hover:text-white hover:bg-blue-900 border-blue-800'
                }`}
              >
                <span>{level.title.split('(')[0].trim()}</span>
                <span className="ml-1.5 opacity-80 text-[11px] font-normal">
                  ({level.badge})
                </span>
              </button>
            ))}
          </div>

          {/* Active Level Detail Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-blue-950 shadow-xs">
                    {activeLevel.badge}
                  </span>
                  <span className="text-xs font-semibold text-blue-200">
                    Age Group: {activeLevel.ageGroup}
                  </span>
                  <span className="text-xs font-semibold text-amber-400">•</span>
                  <span className="text-xs font-semibold text-blue-300">
                    Classes: {activeLevel.grades}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  {activeLevel.title}
                </h3>
                <p className="text-blue-100/90 text-sm leading-relaxed">
                  {activeLevel.description}
                </p>
              </div>

              {/* Key Pillars */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2.5">
                  Core Pedagogical Pillars:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeLevel.keyPillars.map((pillar, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-blue-100">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span className="font-medium">{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subjects & Key Focus */}
              <div className="p-4 rounded-2xl bg-blue-950 border border-amber-400/30 shadow-inner">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                  Subjects & Areas of Study:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeLevel.subjects.map((sub, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-blue-900/80 border border-blue-700 text-xs font-semibold text-blue-100 shadow-2xs">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              {/* Unique Features */}
              <div className="space-y-1.5 text-xs text-blue-200">
                <div className="font-bold text-amber-400 uppercase tracking-wider text-[11px]">
                  Classroom Highlights:
                </div>
                {activeLevel.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="pt-2 flex items-center gap-3 flex-wrap">
                <button
                  onClick={onOpenInquiry}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Apply for {activeLevel.badge}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-blue-300">
                  Affiliated with CBSE New Delhi (Code 430377)
                </span>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-2xl bg-blue-950">
                <img
                  src={activeLevel.image}
                  alt={activeLevel.title}
                  className="w-full h-72 object-cover"
                />
                <div className="p-4 bg-blue-950 text-white space-y-1 border-t border-amber-400/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400">Podar Innovation Center Quality Guarantee</span>
                    <span className="text-[10px] bg-blue-900 border border-amber-400/30 px-2 py-0.5 rounded text-amber-300">Continuous Evaluation</span>
                  </div>
                  <p className="text-xs text-blue-200 mt-1">
                    Standardized curriculum plans, digital worksheets, and regular diagnostic assessments ensure national quality benchmarks.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
