import React, { useState } from 'react';
import { 
  X, 
  GraduationCap, 
  Send, 
  CheckCircle2, 
  Phone, 
  Mail, 
  User, 
  Sparkles, 
  ShieldCheck 
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface QuickInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickInquiryModal: React.FC<QuickInquiryModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    grade: 'Grade 1 (Primary)',
    city: 'Ankleshwar',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.parentName || !formData.phone) {
      alert('Please fill in your name and contact phone number.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-gradient-to-b from-blue-900 to-blue-950 rounded-3xl w-full max-w-md shadow-2xl border-2 border-amber-400 overflow-hidden text-white">
        
        {/* Header */}
        <div className="bg-blue-950 p-5 flex items-center justify-between border-b border-blue-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-amber-400 text-blue-950 font-bold shadow-md">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-white text-base">Admission Inquiry 2026-27</h3>
              <p className="text-xs text-blue-200">Podar World School Ankleshwar (430377)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-blue-300 hover:text-white hover:bg-blue-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1">
                  Parent / Guardian Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  placeholder="e.g. Anand Patel"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-amber-400/40 bg-blue-950 text-white placeholder-blue-300/50 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-amber-300 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="9876543210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-amber-400/40 bg-blue-950 text-white placeholder-blue-300/50 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-300 mb-1">
                    City / Area *
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-amber-400/40 bg-blue-950 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="Ankleshwar" className="bg-blue-950 text-white">Ankleshwar</option>
                    <option value="Bharuch" className="bg-blue-950 text-white">Bharuch</option>
                    <option value="Valia" className="bg-blue-950 text-white">Valia</option>
                    <option value="Hansot" className="bg-blue-950 text-white">Hansot</option>
                    <option value="Other" className="bg-blue-950 text-white">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1">
                  Grade of Interest *
                </label>
                <select
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-amber-400/40 bg-blue-950 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <option value="Podar Jumbo Kids (Playgroup/Nursery/KG)" className="bg-blue-950 text-white">Podar Jumbo Kids (Early Years)</option>
                  <option value="Grade 1 (Primary)" className="bg-blue-950 text-white">Grade 1</option>
                  <option value="Grade 2 (Primary)" className="bg-blue-950 text-white">Grade 2</option>
                  <option value="Grade 3 (Primary)" className="bg-blue-950 text-white">Grade 3</option>
                  <option value="Grade 4 (Primary)" className="bg-blue-950 text-white">Grade 4</option>
                  <option value="Grade 5 (Primary)" className="bg-blue-950 text-white">Grade 5</option>
                  <option value="Grade 6-8 (Middle School)" className="bg-blue-950 text-white">Grade 6–8 (Middle School)</option>
                  <option value="Grade 9-10 (Secondary CBSE)" className="bg-blue-950 text-white">Grade 9–10 (Secondary CBSE)</option>
                  <option value="Grade 11-12 Science (PCM/PCB)" className="bg-blue-950 text-white">Grade 11–12 Science (PCM/PCB)</option>
                  <option value="Grade 11-12 Commerce" className="bg-blue-950 text-white">Grade 11–12 Commerce</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1">
                  Questions / Transport Query (Optional)
                </label>
                <input
                  type="text"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="e.g. Bus stop near Jaldhara Chowk, fee breakdown"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-amber-400/40 bg-blue-950 text-white placeholder-blue-300/50 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request Instant Callback & Prospectus</span>
                </button>
              </div>

              <div className="text-[11px] text-blue-200 text-center flex items-center justify-center gap-1.5 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Zero Donation Policy • 100% Data Confidentiality</span>
              </div>
            </form>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-amber-400 text-blue-950 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-white text-lg">Inquiry Received!</h4>
                <p className="text-xs text-blue-200">
                  Thank you, <strong>{formData.parentName}</strong>. Our admissions counselor will connect with you on <strong>{formData.phone}</strong> within 24 business hours.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-blue-950 border border-amber-400/30 text-xs text-blue-200 space-y-1">
                <div>Direct Desk: <strong className="text-amber-300">{SCHOOL_INFO.contact.phoneAdmissions}</strong></div>
                <div>Campus: Near Rajpipla Cross Road, NH-8 Ankleshwar</div>
              </div>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-400 text-blue-950 text-xs font-bold hover:bg-amber-300 transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
