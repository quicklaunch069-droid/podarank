import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Calendar, 
  Navigation, 
  Send, 
  CheckCircle, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  Car,
  Train,
  Building
} from 'lucide-react';
import { SCHOOL_INFO, FAQ_DATA } from '../data/schoolData';

export const ContactSection: React.FC = () => {
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);
  const [selectedTransitFrom, setSelectedTransitFrom] = useState<'station' | 'gidc' | 'bharuch'>('station');
  const [visitSubmitted, setVisitSubmitted] = useState<boolean>(false);
  const [visitForm, setVisitForm] = useState({
    parentName: '',
    phone: '',
    email: '',
    preferredDate: '',
    preferredTime: '10:00 AM',
    gradeOfInterest: 'Grade 1 (Primary)',
    comments: ''
  });

  const transitGuides = {
    station: {
      title: "From Ankleshwar Railway Station (~4.8 km | 12 mins)",
      directions: "Head east via Station Road towards Old National Highway -> Turn right at Rajpipla Cross Road towards NH-8 -> The campus is situated immediately behind Varsha Hotel on the highway corridor."
    },
    gidc: {
      title: "From Ankleshwar GIDC Core (~3.5 km | 8 mins)",
      directions: "Drive via Jaldhara Chowk towards Rajpipla Chokdi -> Merge safely onto NH-8 service road -> School campus is clearly visible near the Varsha Hotel junction with dedicated bus parking."
    },
    bharuch: {
      title: "From Bharuch City / Zadeshwar (~14 km | 20 mins)",
      directions: "Take the NH-48 / NH-8 south corridor over the Narmada Bridge towards Ankleshwar -> Take the exit at Rajpipla Cross Road -> Take the service lane directly behind Varsha Hotel."
    }
  };

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitForm.parentName || !visitForm.phone || !visitForm.preferredDate) {
      alert("Please fill in parent name, phone number, and preferred visit date.");
      return;
    }
    setVisitSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>Connect & Campus Visit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Visit Our NH-8 Campus & <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
              Experience the Podar Difference
            </span>
          </h2>
          <p className="text-blue-100/80 text-sm sm:text-base mt-4 leading-relaxed">
            Conveniently accessible from Ankleshwar, Bharuch, and surrounding industrial hubs. Schedule an interactive campus tour or connect directly with our admissions counselor.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="p-5 rounded-2xl bg-blue-950/80 border border-amber-400/30 shadow-lg space-y-2">
            <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold w-fit shadow-sm">
              <MapPin className="w-5 h-5" />
            </div>
            <h4 className="font-serif font-bold text-white text-base">Campus Address</h4>
            <p className="text-xs text-blue-200 leading-relaxed">
              {SCHOOL_INFO.address.line1}, {SCHOOL_INFO.address.landmark}, {SCHOOL_INFO.address.city}, Gujarat {SCHOOL_INFO.address.pincode}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-blue-950/80 border border-amber-400/30 shadow-lg space-y-2">
            <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold w-fit shadow-sm">
              <Phone className="w-5 h-5" />
            </div>
            <h4 className="font-serif font-bold text-white text-base">Admissions Hotline</h4>
            <p className="text-xs text-blue-200 leading-relaxed">
              <a href={`tel:${SCHOOL_INFO.contact.phoneAdmissions}`} className="font-bold text-amber-300 hover:text-amber-400 block text-sm">
                {SCHOOL_INFO.contact.phoneAdmissions}
              </a>
              <span className="text-[11px] text-blue-300">General: {SCHOOL_INFO.contact.phoneGeneral}</span>
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-blue-950/80 border border-amber-400/30 shadow-lg space-y-2">
            <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold w-fit shadow-sm">
              <Mail className="w-5 h-5" />
            </div>
            <h4 className="font-serif font-bold text-white text-base">Official Email</h4>
            <p className="text-xs text-blue-200 leading-relaxed">
              <a href={`mailto:${SCHOOL_INFO.contact.emailGeneral}`} className="text-amber-300 hover:text-amber-400 block">
                {SCHOOL_INFO.contact.emailGeneral}
              </a>
              <span className="text-[11px] text-blue-300">Principal: {SCHOOL_INFO.contact.emailPrincipal}</span>
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-blue-950/80 border border-amber-400/30 shadow-lg space-y-2">
            <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold w-fit shadow-sm">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="font-serif font-bold text-white text-base">Admissions Office</h4>
            <p className="text-xs text-blue-200 leading-relaxed">
              {SCHOOL_INFO.contact.officeHours} <br />
              <span className="text-[11px] text-amber-300">Parents welcome for campus walkthroughs</span>
            </p>
          </div>
        </div>

        {/* Directions & Visit Scheduler Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left: Interactive Directions Guide & Map Info (6 cols) */}
          <div className="lg:col-span-6 bg-gradient-to-b from-blue-900/90 to-blue-950/90 rounded-3xl p-6 sm:p-8 border-2 border-amber-400/40 shadow-2xl backdrop-blur-md space-y-6">
            <div className="border-b border-blue-800 pb-3">
              <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                <Navigation className="w-5 h-5 text-amber-400" />
                <span>Interactive Route & Transit Guide</span>
              </h3>
              <p className="text-xs text-blue-300 mt-0.5">
                Strategic location on NH-8 corridor near Rajpipla Chokdi.
              </p>
            </div>

            {/* Transit Starting Point Switcher */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedTransitFrom('station')}
                className={`flex-1 py-2 px-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 border ${
                  selectedTransitFrom === 'station'
                    ? 'bg-amber-400 text-blue-950 border-amber-300 shadow-md font-extrabold'
                    : 'bg-blue-950/80 text-blue-200 border-blue-800 hover:text-white'
                }`}
              >
                <Train className="w-3.5 h-3.5" />
                <span>From Station</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTransitFrom('gidc')}
                className={`flex-1 py-2 px-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 border ${
                  selectedTransitFrom === 'gidc'
                    ? 'bg-amber-400 text-blue-950 border-amber-300 shadow-md font-extrabold'
                    : 'bg-blue-950/80 text-blue-200 border-blue-800 hover:text-white'
                }`}
              >
                <Building className="w-3.5 h-3.5" />
                <span>From GIDC</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTransitFrom('bharuch')}
                className={`flex-1 py-2 px-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 border ${
                  selectedTransitFrom === 'bharuch'
                    ? 'bg-amber-400 text-blue-950 border-amber-300 shadow-md font-extrabold'
                    : 'bg-blue-950/80 text-blue-200 border-blue-800 hover:text-white'
                }`}
              >
                <Car className="w-3.5 h-3.5" />
                <span>From Bharuch</span>
              </button>
            </div>

            {/* Selected Route Info Box */}
            <div className="p-4 rounded-2xl bg-blue-950 border border-amber-400/30 space-y-2 text-xs">
              <div className="font-bold text-amber-300">
                {transitGuides[selectedTransitFrom].title}
              </div>
              <p className="text-blue-100 leading-relaxed">
                {transitGuides[selectedTransitFrom].directions}
              </p>
            </div>

            {/* Simulated Live Location Visual */}
            <div className="rounded-2xl overflow-hidden border border-amber-400/40 relative bg-blue-950 text-white p-5 space-y-3 shadow-inner">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400">
                    GPS Coordinates
                  </span>
                  <div className="text-sm font-bold mt-0.5">21.6264° N, 73.0152° E</div>
                </div>
                <a
                  href="https://maps.google.com/?q=Podar+World+School+Ankleshwar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-amber-400 text-blue-950 font-bold text-xs hover:bg-amber-300 transition-colors inline-flex items-center gap-1 shadow-md"
                >
                  <span>Open in Google Maps</span>
                  <span>↗</span>
                </a>
              </div>
              <p className="text-[11px] text-blue-200">
                Landmark: Near Rajpipla Cross Road, Behind Varsha Hotel, National Highway 8, Ankleshwar.
              </p>
            </div>
          </div>

          {/* Right: Book a Campus Walkthrough (6 cols) */}
          <div className="lg:col-span-6 bg-gradient-to-b from-blue-900/90 to-blue-950/90 rounded-3xl p-6 sm:p-8 border-2 border-amber-400/40 shadow-2xl backdrop-blur-md">
            <div className="border-b border-blue-800 pb-3 mb-5">
              <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-400" />
                <span>Schedule a Campus Walkthrough</span>
              </h3>
              <p className="text-xs text-blue-300 mt-0.5">
                Meet educators, inspect our 3D labs, and tour the sporting facilities.
              </p>
            </div>

            {!visitSubmitted ? (
              <form onSubmit={handleVisitSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-amber-300 mb-1">Parent's Name *</label>
                    <input
                      type="text"
                      required
                      value={visitForm.parentName}
                      onChange={(e) => setVisitForm({ ...visitForm, parentName: e.target.value })}
                      placeholder="e.g. Vikram Shah"
                      className="w-full px-3 py-2 rounded-xl border border-amber-400/40 bg-blue-950 text-white placeholder-blue-300/50 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={visitForm.phone}
                      onChange={(e) => setVisitForm({ ...visitForm, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full px-3 py-2 rounded-xl border border-amber-400/40 bg-blue-950 text-white placeholder-blue-300/50 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 mb-1">Preferred Date *</label>
                    <input
                      type="date"
                      required
                      value={visitForm.preferredDate}
                      onChange={(e) => setVisitForm({ ...visitForm, preferredDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-amber-400/40 bg-blue-950 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 mb-1">Preferred Time Slot</label>
                    <select
                      value={visitForm.preferredTime}
                      onChange={(e) => setVisitForm({ ...visitForm, preferredTime: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-amber-400/40 bg-blue-950 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      <option value="9:00 AM" className="bg-blue-950 text-white">9:00 AM – Morning</option>
                      <option value="10:30 AM" className="bg-blue-950 text-white">10:30 AM – Morning</option>
                      <option value="12:00 PM" className="bg-blue-950 text-white">12:00 PM – Noon</option>
                      <option value="2:30 PM" className="bg-blue-950 text-white">2:30 PM – Afternoon</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-amber-300 mb-1">Grade of Interest</label>
                    <select
                      value={visitForm.gradeOfInterest}
                      onChange={(e) => setVisitForm({ ...visitForm, gradeOfInterest: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-amber-400/40 bg-blue-950 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      <option value="Podar Jumbo Kids (Playgroup/Nursery/KG)" className="bg-blue-950 text-white">Podar Jumbo Kids (Playgroup / Nursery / KG)</option>
                      <option value="Primary School (Grades 1-5)" className="bg-blue-950 text-white">Primary School (Grades 1–5)</option>
                      <option value="Middle School (Grades 6-8)" className="bg-blue-950 text-white">Middle School (Grades 6–8)</option>
                      <option value="Secondary (Grades 9-10 CBSE)" className="bg-blue-950 text-white">Secondary School (Grades 9–10 CBSE)</option>
                      <option value="Senior Secondary (Grades 11-12 Science/Commerce)" className="bg-blue-950 text-white">Senior Secondary (Grades 11–12 Science / Commerce)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Confirm Campus Appointment</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-3">
                <div className="w-12 h-12 rounded-full bg-amber-400 text-blue-950 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <h4 className="font-serif font-bold text-white text-lg">Campus Visit Scheduled!</h4>
                <p className="text-xs text-blue-200 max-w-sm mx-auto">
                  Thank you, <strong>{visitForm.parentName}</strong>. Our admissions officer has reserved your appointment on <strong>{visitForm.preferredDate}</strong> at <strong>{visitForm.preferredTime}</strong>. We look forward to welcoming your family!
                </p>
                <button
                  onClick={() => setVisitSubmitted(false)}
                  className="text-xs text-amber-300 font-bold hover:underline cursor-pointer"
                >
                  Book another slot
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Parent FAQs Accordion */}
        <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 rounded-3xl p-6 sm:p-8 lg:p-10 border-2 border-amber-400/40 shadow-2xl max-w-4xl mx-auto backdrop-blur-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2 shadow-sm">
              <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>Parent Questions & Clarifications</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = activeFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-amber-400/30 bg-blue-950/80 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setActiveFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-blue-900/60 transition-colors cursor-pointer"
                  >
                    <span className="font-bold text-white text-xs sm:text-sm">
                      {faq.question}
                    </span>
                    <span className="text-amber-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-blue-200 leading-relaxed border-t border-blue-800 bg-blue-950/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
