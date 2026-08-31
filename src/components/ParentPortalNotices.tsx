import React, { useState } from 'react';
import { 
  Bell, 
  Calendar, 
  Clock, 
  Download
} from 'lucide-react';
import { SCHOOL_NOTICES, SCHOOL_INFO } from '../data/schoolData';
import { NoticeItem } from '../types';

export const ParentPortalNotices: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeNotice, setActiveNotice] = useState<NoticeItem | null>(null);

  const categories = ['All', 'Admissions', 'Academic', 'Events', 'Examinations', 'Circulars'];

  const filteredNotices = selectedCategory === 'All'
    ? SCHOOL_NOTICES
    : SCHOOL_NOTICES.filter(n => n.category === selectedCategory);

  const academicEvents = [
    { date: "Current Session", title: "Admissions Counseling 2026-27", type: "Admissions", highlight: true },
    { date: "15th Aug 2026", title: "Independence Day & Cultural Parade", type: "Celebration" },
    { date: "Sep 2026", title: "CBSE Periodic Assessment II & Evaluation", type: "Exam" },
    { date: "Oct 2026", title: "Annual Science & Innovation Expo 'Inventure'", type: "Academic" },
    { date: "Nov 2026", title: "Inter-House Athletic & Sports Championship", type: "Sports" },
    { date: "Dec 2026", title: "Annual Cultural Day & Performing Arts Fest", type: "Cultural" },
  ];

  return (
    <section id="notices" className="py-16 lg:py-20 bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Bell className="w-4 h-4 text-amber-400" />
            <span>Parent Portal & Notice Board</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Latest Circulars, Events & <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
              Academic Calendar 2026-27
            </span>
          </h2>
          <p className="text-blue-100/80 text-sm sm:text-base mt-4 leading-relaxed">
            Stay updated with school announcements, examination schedules, parent-teacher meets, and downloadable student resources.
          </p>
        </div>

        {/* Main Grid: Left Notices, Right Calendar & Timings */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Live Notice Board (7 cols) */}
          <div className="lg:col-span-7 bg-gradient-to-b from-blue-900/90 to-blue-950/90 rounded-3xl p-6 sm:p-8 border-2 border-amber-400/40 shadow-2xl backdrop-blur-md space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-blue-800 pb-4">
              <div className="flex items-center gap-2">
                <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold shadow-md">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-white text-lg">Live Notice Board</h3>
                  <p className="text-xs text-blue-300">Official circulars from Principal's Desk</p>
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-1">
                {categories.slice(0, 4).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                      selectedCategory === cat
                        ? 'bg-amber-400 text-blue-950 font-bold border-amber-300 shadow-sm'
                        : 'bg-blue-950/80 text-blue-200 border-blue-800 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Notices List */}
            <div className="space-y-3">
              {filteredNotices.map((notice) => (
                <div
                  key={notice.id}
                  onClick={() => setActiveNotice(notice)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    notice.isImportant
                      ? 'bg-blue-900/90 border-amber-400/80 hover:border-amber-400 shadow-md ring-1 ring-amber-400/40'
                      : 'bg-blue-950/70 border-blue-800 hover:border-amber-400/50 hover:bg-blue-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-950 text-amber-300 border border-amber-400/30">
                      {notice.category}
                    </span>
                    <span className="text-[11px] font-semibold text-blue-300">
                      {notice.date}
                    </span>
                  </div>
                  <h4 className="font-serif font-bold text-white text-sm mt-2">{notice.title}</h4>
                  <p className="text-xs text-blue-200/90 line-clamp-2 mt-1 leading-relaxed">
                    {notice.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Downloadable Documents */}
            <div className="pt-3 border-t border-blue-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-3">
                Download Student Handbooks & Guides:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { name: "Academic Calendar 2026-27", size: "1.2 MB PDF" },
                  { name: "Uniform & Dress Code Guide", size: "850 KB PDF" },
                  { name: "CBSE Syllabus & Booklist", size: "2.1 MB PDF" },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      const blob = new Blob([`Official Handbook: ${item.name}\nPodar World School Ankleshwar (CBSE Affiliation 430377)`], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${item.name.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="p-2.5 rounded-xl bg-blue-950 border border-amber-400/30 hover:border-amber-400 text-left transition-all cursor-pointer flex items-center justify-between text-xs hover:bg-blue-900"
                  >
                    <div>
                      <div className="font-bold text-white truncate">{item.name}</div>
                      <div className="text-[10px] text-blue-300">{item.size}</div>
                    </div>
                    <Download className="w-3.5 h-3.5 text-amber-400 shrink-0 ml-1" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Timings & Academic Events (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* School Timings Card */}
            <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 rounded-3xl p-6 border-2 border-amber-400/40 shadow-2xl backdrop-blur-md space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold shadow-md">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-white text-lg">Campus Timings</h3>
                  <p className="text-xs text-blue-300">Regular Academic Hours</p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3.5 rounded-2xl bg-blue-950 border border-blue-800">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white">Podar Jumbo Kids (Pre-Primary)</span>
                    <span className="font-semibold text-amber-300 bg-blue-900 px-2 py-0.5 rounded border border-amber-400/30">Mon–Fri</span>
                  </div>
                  <div className="text-blue-200 mt-1">{SCHOOL_INFO.contact.schoolTimings.prePrimary}</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-blue-950 border border-blue-800">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white">Primary & Secondary (Grades I to X)</span>
                    <span className="font-semibold text-blue-200 bg-blue-900 px-2 py-0.5 rounded border border-blue-700">Mon–Sat</span>
                  </div>
                  <div className="text-blue-200 mt-1">{SCHOOL_INFO.contact.schoolTimings.primarySecondary}</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-blue-950 border border-blue-800">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white">Senior Secondary (Grades XI & XII)</span>
                    <span className="font-semibold text-blue-200 bg-blue-900 px-2 py-0.5 rounded border border-blue-700">Mon–Sat</span>
                  </div>
                  <div className="text-blue-200 mt-1">{SCHOOL_INFO.contact.schoolTimings.seniorSecondary}</div>
                </div>
              </div>

              <div className="text-[11px] text-blue-300">
                * Note: 2nd and 4th Saturdays are non-instructional days for students.
              </div>
            </div>

            {/* Upcoming Academic Calendar Card */}
            <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 text-white rounded-3xl p-6 border-2 border-amber-400/40 shadow-2xl backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between border-b border-blue-800 pb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-400" />
                  <h3 className="font-serif font-bold text-white text-lg">Key Dates & Events</h3>
                </div>
                <span className="text-[10px] uppercase font-bold text-blue-950 bg-amber-400 px-2.5 py-0.5 rounded font-mono">
                  2026-27
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                {academicEvents.map((evt, idx) => (
                  <div 
                    key={idx} 
                    className={`p-3 rounded-2xl border ${
                      evt.highlight 
                        ? 'bg-blue-900 border-amber-400 text-amber-300 shadow-sm' 
                        : 'bg-blue-950/80 border-blue-800 text-blue-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs">{evt.title}</span>
                      <span className="text-[10px] font-bold px-2 py-0.2 rounded bg-blue-900 text-amber-300 border border-amber-400/30 font-mono">
                        {evt.date}
                      </span>
                    </div>
                    <div className="text-[11px] opacity-80 mt-0.5">{evt.type}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Notice Full View Modal */}
        {activeNotice && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-gradient-to-b from-blue-900 to-blue-950 border-2 border-amber-400 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-2xl text-white">
              <div className="flex items-start justify-between border-b border-blue-800 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-950 bg-amber-400 px-2 py-0.5 rounded font-mono">
                    {activeNotice.category}
                  </span>
                  <h4 className="font-serif font-bold text-white text-lg mt-2">{activeNotice.title}</h4>
                </div>
                <button
                  onClick={() => setActiveNotice(null)}
                  className="text-blue-300 hover:text-white text-lg font-bold p-1 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs text-blue-100 leading-relaxed">
                <div className="text-amber-300 font-semibold">Date: {activeNotice.date}</div>
                <p className="text-white text-sm">
                  {activeNotice.description}
                </p>
                <div className="p-3.5 rounded-2xl bg-blue-950 border border-blue-800 text-blue-200">
                  Issued by: Podar World School Ankleshwar Administration Office.<br />
                  For inquiries: ankleshwar@podar.org | +91 72010 48000
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setActiveNotice(null)}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs transition-colors cursor-pointer shadow-md"
                >
                  Close Notice
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
