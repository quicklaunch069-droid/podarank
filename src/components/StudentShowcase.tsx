import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Award,
  Star,
  Medal,
  Sparkles,
  BookOpen,
  Activity,
  Music,
  Lightbulb,
  ChevronRight,
  Quote,
  CheckCircle2,
  X,
  Maximize2
} from 'lucide-react';
import { STUDENT_SHOWCASE, STUDENT_SUCCESS_STORIES } from '../data/schoolData';
import { StudentShowcaseItem } from '../types';

export const StudentShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedStudent, setSelectedStudent] = useState<StudentShowcaseItem | null>(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

  const categories = ['All', 'Academics', 'Sports', 'Cultural', 'Innovation & STEM'];

  const filteredItems = activeCategory === 'All'
    ? STUDENT_SHOWCASE
    : STUDENT_SHOWCASE.filter(item => item.category === activeCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Academics':
        return <BookOpen className="w-4 h-4" />;
      case 'Sports':
        return <Activity className="w-4 h-4" />;
      case 'Cultural':
        return <Music className="w-4 h-4" />;
      case 'Innovation & STEM':
        return <Lightbulb className="w-4 h-4" />;
      default:
        return <Trophy className="w-4 h-4" />;
    }
  };

  return (
    <section id="student-showcase" className="py-20 bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white relative overflow-hidden">
      {/* Decorative Golden Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-sm font-semibold tracking-wide uppercase mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Celebrating Student Excellence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Hall of <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">Achievement & Glory</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-blue-100/80 leading-relaxed">
            From scoring district top percentiles in CBSE board examinations to clinching state sports golds and national innovation trophies, our students exemplify the true spirit of <span className="text-amber-300 font-medium">Adarsh, Satya, Ahimsa, and Seva</span>.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-showcase-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2 border ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-blue-950 font-bold border-amber-300 shadow-lg shadow-amber-500/20 scale-105'
                  : 'bg-blue-900/40 hover:bg-blue-900/80 text-blue-200 border-blue-800/60 hover:border-amber-400/40'
              }`}
            >
              {getCategoryIcon(cat)}
              <span>{cat}</span>
              {cat === 'All' && (
                <span className="ml-1 text-xs px-1.5 py-0.5 rounded-full bg-blue-950/50 text-amber-300">
                  {STUDENT_SHOWCASE.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Featured Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group bg-gradient-to-b from-blue-900/60 to-blue-950/80 rounded-2xl border border-amber-400/30 hover:border-amber-400/80 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 relative overflow-hidden backdrop-blur-sm"
              >
                {/* Top Badge Banner */}
                <div className="absolute top-0 right-0">
                  <div className="bg-gradient-to-l from-amber-400 to-amber-500 text-blue-950 text-xs font-bold px-4 py-1 rounded-bl-xl shadow-md flex items-center gap-1">
                    <Medal className="w-3.5 h-3.5 text-blue-950" />
                    <span>{item.badge}</span>
                  </div>
                </div>

                <div>
                  {/* Student Image & Category Icon */}
                  <div className="flex items-center gap-4 mb-5 pt-2">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.studentName}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-full object-cover border-2 border-amber-400 shadow-md group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute -bottom-1 -right-1 p-1 bg-amber-400 text-blue-950 rounded-full shadow-sm">
                        {getCategoryIcon(item.category)}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-lg text-white group-hover:text-amber-300 transition-colors">
                        {item.studentName}
                      </h3>
                      <p className="text-xs text-blue-200">{item.grade}</p>
                      <span className="inline-block mt-1 text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
                        {item.category} • {item.year}
                      </span>
                    </div>
                  </div>

                  {/* Title & Key Metric */}
                  <h4 className="text-base font-semibold text-amber-100 mb-2">
                    {item.title}
                  </h4>

                  {item.scoreOrMetric && (
                    <div className="inline-block bg-blue-950/80 border border-blue-700/60 rounded-lg px-3 py-1.5 text-xs font-bold text-amber-300 mb-3 shadow-inner">
                      ★ {item.scoreOrMetric}
                    </div>
                  )}

                  <p className="text-sm text-blue-100/80 line-clamp-3 leading-relaxed mb-4">
                    {item.story}
                  </p>

                  {item.quote && (
                    <div className="bg-blue-950/60 rounded-xl p-3 border-l-2 border-amber-400 italic text-xs text-blue-200 mb-4 flex items-start gap-2">
                      <Quote className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>"{item.quote}"</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-blue-800/50 flex items-center justify-between">
                  <span className="text-xs text-blue-300 font-medium">
                    {item.award}
                  </span>
                  <button
                    onClick={() => setSelectedStudent(item)}
                    className="p-2 rounded-lg bg-amber-400/20 hover:bg-amber-400 text-amber-300 hover:text-blue-950 transition-colors"
                    title="View Full Profile"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Outstanding Alumni & Success Stories Spotlight */}
        <div className="bg-gradient-to-r from-blue-900/90 via-indigo-950/90 to-blue-900/90 border-2 border-amber-400/50 rounded-3xl p-8 lg:p-12 mb-16 shadow-2xl relative overflow-hidden backdrop-blur-md">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-400/10 rounded-full blur-2xl" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 border-b border-amber-400/30 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-widest mb-1">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>Alumni Spotlight</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Transforming Ambitions into Reality
              </h3>
            </div>
            <div className="flex items-center gap-2 text-sm text-blue-200">
              <CheckCircle2 className="w-5 h-5 text-amber-400" />
              <span>Mentorship from Foundation to Prestigious Careers</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {STUDENT_SUCCESS_STORIES.map((story) => (
              <div
                key={story.id}
                className="bg-blue-950/70 border border-amber-400/30 hover:border-amber-400/70 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={story.image}
                    alt={story.studentName}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-md shrink-0"
                  />
                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      {story.batch}
                    </span>
                    <h4 className="text-lg font-serif font-bold text-white">
                      {story.studentName}
                    </h4>
                    <p className="text-xs font-medium text-amber-200 mt-0.5">
                      {story.field}
                    </p>
                    <div className="mt-1.5 inline-block text-xs font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 rounded px-2 py-0.5">
                      {story.achievement}
                    </div>
                  </div>
                </div>

                <h5 className="text-sm font-semibold text-blue-100 mb-2">
                  "{story.headline}"
                </h5>
                <p className="text-xs text-blue-200/90 leading-relaxed mb-4">
                  {story.narrative}
                </p>

                <div className="text-xs italic text-amber-300/90 bg-blue-900/40 p-2.5 rounded-lg border-l-2 border-amber-400">
                  {story.mentorQuote}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inspiring Photo & Event Highlights */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-serif font-bold text-white">
              Campus Life in Action: <span className="text-amber-300">Moments of Triumph</span>
            </h3>
            <p className="text-sm text-blue-200 mt-1">
              Glimpses of academic fairs, robotic exhibits, sports meets, and artistic celebrations
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Science & Robotics Expo",
                image: "/src/assets/images/podar_science_lab_1788158336890.jpg",
                tag: "Innovation"
              },
              {
                title: "Inter-House Athletic Championship",
                image: "/src/assets/images/podar_sports_arena_1788158365357.jpg",
                tag: "Sports"
              },
              {
                title: "Reading Circles & Library Fairs",
                image: "/src/assets/images/podar_library_hall_1788158351408.jpg",
                tag: "Academics"
              },
              {
                title: "Annual Day & Cultural Panorama",
                image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
                tag: "Cultural"
              }
            ].map((galleryItem, i) => (
              <div
                key={i}
                onClick={() => setSelectedGalleryImage(galleryItem.image)}
                className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer border border-amber-400/30 hover:border-amber-400 shadow-md transition-all duration-300"
              >
                <img
                  src={galleryItem.image}
                  alt={galleryItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-blue-950/80 px-2 py-0.5 rounded border border-amber-400/40">
                    {galleryItem.tag}
                  </span>
                  <h5 className="text-xs font-semibold text-white mt-1 truncate">
                    {galleryItem.title}
                  </h5>
                </div>
                <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-blue-950/80 text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Modal for Detailed Student Profile */}
      <AnimatePresence>
        {selectedStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gradient-to-b from-blue-900 to-blue-950 border-2 border-amber-400 rounded-3xl max-w-lg w-full p-6 sm:p-8 text-white shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedStudent(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-blue-950/80 text-blue-200 hover:text-white hover:bg-rose-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={selectedStudent.image}
                  alt={selectedStudent.studentName}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-lg"
                />
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    {selectedStudent.category} • {selectedStudent.year}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-white">
                    {selectedStudent.studentName}
                  </h3>
                  <p className="text-sm text-blue-200">{selectedStudent.grade}</p>
                </div>
              </div>

              <div className="bg-blue-950/80 border border-amber-400/40 rounded-xl p-4 mb-5">
                <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1">
                  Honour & Citation
                </div>
                <div className="text-sm font-bold text-white">
                  {selectedStudent.award}
                </div>
                {selectedStudent.scoreOrMetric && (
                  <div className="mt-2 text-xs font-semibold text-emerald-300">
                    ★ Key Milestone: {selectedStudent.scoreOrMetric}
                  </div>
                )}
              </div>

              <div className="space-y-4 text-sm text-blue-100/90 leading-relaxed mb-6">
                <p>{selectedStudent.story}</p>
                {selectedStudent.quote && (
                  <div className="bg-blue-900/50 p-3 rounded-xl border-l-2 border-amber-400 italic text-xs text-blue-200">
                    "{selectedStudent.quote}"
                  </div>
                )}
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 font-bold hover:brightness-110 transition-all shadow-md"
              >
                Close Profile
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal for Image Preview */}
      <AnimatePresence>
        {selectedGalleryImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedGalleryImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedGalleryImage}
                alt="Enlarged Campus Moment"
                referrerPolicy="no-referrer"
                className="w-full max-h-[85vh] object-contain rounded-2xl border-2 border-amber-400 shadow-2xl"
              />
              <button
                onClick={() => setSelectedGalleryImage(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-blue-950/90 text-white hover:bg-rose-600 transition-colors shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
