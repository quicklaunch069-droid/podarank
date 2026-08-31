import React, { useState } from 'react';
import { 
  Trophy, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  Leaf, 
  MessageSquare, 
  Music, 
  BookOpen, 
  Award, 
  Flame, 
  Heart, 
  HelpingHand,
  CheckCircle2
} from 'lucide-react';
import { HOUSES } from '../data/schoolData';

export const StudentLifeAndHouses: React.FC = () => {
  const [activeHouse, setActiveHouse] = useState<string>('Satya (Truth)');

  const clubs = [
    {
      name: "Robotics & Artificial Intelligence Club",
      desc: "Hands-on robotics prototyping, Arduino IoT projects, and computational coding in Python and Scratch.",
      icon: Cpu,
      badge: "Tech Innovation",
    },
    {
      name: "Eco-Warriors & Nature Conservation",
      desc: "Driving tree plantations in Ankleshwar, promoting zero-waste campus habits, and conducting water audits.",
      icon: Leaf,
      badge: "Environment",
    },
    {
      name: "Model United Nations & Debating Guild",
      desc: "Fostering global diplomacy, articulation, parliamentary debates, and critical policy deliberations.",
      icon: MessageSquare,
      badge: "Leadership",
    },
    {
      name: "Symphony Music & Performing Arts",
      desc: "Training in Indian classical & contemporary vocals, instrumental music, theatrical expression, and dance.",
      icon: Music,
      badge: "Creative Arts",
    },
    {
      name: "Young Authors & Creative Literature",
      desc: "Publishing school anthologies, creative storytelling, poetry slams, and literary journalism.",
      icon: BookOpen,
      badge: "Literary",
    },
    {
      name: "Podar Athletic & Sports Academy",
      desc: "Professional NIS-coached training in football, cricket, lawn tennis, basketball, badminton, and track & field.",
      icon: Trophy,
      badge: "Sports & Fitness",
    }
  ];

  const recentAchievements = [
    {
      title: "National Canva Education Innovation Award 2026",
      desc: "Podar World School Ankleshwar students and educators secured national distinction for creative AI design.",
      category: "National Recognition"
    },
    {
      title: "100% CBSE Pass Rate with 42% Distinction",
      desc: "Grade X & XII students achieved exceptional results with top scores in Science and Commerce streams.",
      category: "Academic Excellence"
    },
    {
      title: "District Inter-School Football & Athletic Gold",
      desc: "Under-14 and Under-17 school teams triumphed at the Bharuch District CBSE Sahodaya championship.",
      category: "Sports"
    }
  ];

  const getHouseIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Heart': return <Heart className="w-6 h-6" />;
      case 'HelpingHand': return <HelpingHand className="w-6 h-6" />;
      case 'Flame': return <Flame className="w-6 h-6" />;
      default: return <ShieldCheck className="w-6 h-6" />;
    }
  };

  return (
    <section id="student-life" className="py-16 lg:py-20 bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Co-Curriculars & House System</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Vibrant Student Life: <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
              Houses, Clubs & Holistic Flourishing
            </span>
          </h2>
          <p className="text-blue-100/80 text-sm sm:text-base mt-4 leading-relaxed">
            Beyond academic mastery, we nurture character, leadership, creativity, and sportsmanship through our vibrant four-house system and student-led activity clubs.
          </p>
        </div>

        {/* The 4 Houses Section */}
        <div className="mb-14">
          <div className="text-center mb-6">
            <h3 className="text-xl font-serif font-bold text-white">The Four Podar Houses</h3>
            <p className="text-xs text-blue-200 mt-1">Every student is inducted into a house to foster healthy camaraderie and leadership.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HOUSES.map((house) => {
              const isSelected = activeHouse === house.name;
              return (
                <div
                  key={house.name}
                  onClick={() => setActiveHouse(house.name)}
                  className={`p-6 rounded-2xl border-2 transition-all cursor-pointer space-y-3 ${
                    isSelected
                      ? 'bg-blue-900 border-amber-400 shadow-xl shadow-amber-500/10 scale-105'
                      : 'bg-blue-950/80 border-amber-400/30 hover:border-amber-400 hover:bg-blue-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold shadow-md">
                      {getHouseIcon(house.icon)}
                    </div>
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-wider bg-blue-950 px-2 py-0.5 rounded border border-amber-400/30">
                      {house.color}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-serif font-bold text-white text-lg">{house.name}</h4>
                    <div className="text-xs font-semibold text-amber-300 mt-0.5">
                      Virtue: {house.virtue}
                    </div>
                  </div>

                  <p className="text-xs text-blue-200 italic">
                    "{house.motto}"
                  </p>

                  <p className="text-xs text-blue-100/80 pt-1 leading-relaxed">
                    {house.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Student Clubs Grid */}
        <div className="mb-14">
          <div className="text-center mb-6">
            <h3 className="text-xl font-serif font-bold text-white">Co-Curricular & Special Interest Clubs</h3>
            <p className="text-xs text-blue-200 mt-1">Weekly sessions integrated into the school timetable for practical discovery.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {clubs.map((club, idx) => {
              const Icon = club.icon;
              return (
                <div key={idx} className="p-5 rounded-2xl border border-amber-400/30 bg-blue-950/80 hover:border-amber-400 shadow-lg space-y-2 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-900 text-amber-300 border border-amber-400/30">
                      {club.badge}
                    </span>
                  </div>
                  <h4 className="font-serif font-bold text-white text-base">{club.name}</h4>
                  <p className="text-xs text-blue-200/90 leading-relaxed">
                    {club.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Achievements & Accolades Banner */}
        <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-amber-400/40 backdrop-blur-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-800 pb-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>Hall of Distinction</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mt-1">Recent School Achievements & Accolades</h3>
            </div>
            <span className="text-xs text-blue-200 bg-blue-950 px-3 py-1 rounded-full border border-blue-700">Podar World School Ankleshwar</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentAchievements.map((ach, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-blue-950/80 border border-amber-400/30 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-950 bg-amber-400 px-2 py-0.5 rounded font-mono">
                  {ach.category}
                </span>
                <h4 className="font-serif font-bold text-white text-base pt-1">{ach.title}</h4>
                <p className="text-xs text-blue-200 leading-relaxed">{ach.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
