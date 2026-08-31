import React, { useState } from 'react';
import { 
  GraduationCap, 
  Calculator, 
  FileText, 
  CheckCircle, 
  Download, 
  AlertCircle, 
  Send, 
  Sparkles,
  PhoneCall,
  Calendar,
  User,
  MapPin,
  Bus,
  ShieldCheck,
  CheckCircle2,
  Printer,
  FileDown,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  FEE_STRUCTURE_ESTIMATES, 
  REQUIRED_ADMISSION_DOCS, 
  DOWNLOADABLE_ADMISSION_FORMS,
  SCHOOL_INFO 
} from '../data/schoolData';
import { AdmissionApplication, DownloadableAdmissionForm } from '../types';

export const AdmissionsHub: React.FC = () => {
  // Tab selector: 'form' | 'steps' | 'downloads' | 'fee-calculator' | 'documents'
  const [activeTab, setActiveTab] = useState<'form' | 'steps' | 'downloads' | 'fee-calculator' | 'documents'>('form');

  // Multi-step Application Wizard State
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<AdmissionApplication>({
    studentName: '',
    dob: '',
    gradeApplying: 'Grade 1 (Primary)',
    gender: 'Male',
    parentName: '',
    relationship: 'Father',
    phone: '',
    email: '',
    currentSchool: '',
    address: '',
    city: 'Ankleshwar GIDC',
    requiresTransport: true,
    preferredPickupPoint: 'GIDC Ankleshwar',
    additionalNotes: ''
  });

  const [applicationSubmitted, setApplicationSubmitted] = useState<boolean>(false);
  const [generatedAppId, setGeneratedAppId] = useState<string>('');
  const [downloadModalDoc, setDownloadModalDoc] = useState<DownloadableAdmissionForm | null>(null);

  // Fee Estimator State
  const [selectedFeeGradeIndex, setSelectedFeeGradeIndex] = useState<number>(2); // Default Grade I-II
  const [transportRouteFee, setTransportRouteFee] = useState<number>(18000); // Annual bus fee estimate
  const [includeTransportInFee, setIncludeTransportInFee] = useState<boolean>(true);

  const gradeOptions = [
    "Playgroup (Age 2-3)",
    "Nursery (Age 3-4)",
    "Junior KG (Age 4-5)",
    "Senior KG (Age 5-6)",
    "Grade 1 (Primary)",
    "Grade 2 (Primary)",
    "Grade 3 (Primary)",
    "Grade 4 (Primary)",
    "Grade 5 (Primary)",
    "Grade 6 (Middle School)",
    "Grade 7 (Middle School)",
    "Grade 8 (Middle School)",
    "Grade 9 (Secondary CBSE)",
    "Grade 10 (Secondary CBSE)",
    "Grade 11 - Science (PCM/PCB)",
    "Grade 11 - Commerce",
    "Grade 12 - Science (PCM/PCB)",
    "Grade 12 - Commerce"
  ];

  const handleInputChange = (field: keyof AdmissionApplication, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.studentName || !formData.dob) {
        alert("Please enter the student's full name and date of birth.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.parentName || !formData.phone || formData.phone.length < 10) {
        alert("Please enter a valid parent name and 10-digit mobile number.");
        return;
      }
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    }
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `PWS-ANK-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedAppId(newId);
    setApplicationSubmitted(true);

    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // Confetti fallback
    }
  };

  const handlePrintSlip = () => {
    window.print();
  };

  // Fee calculation logic
  const selectedGradeFee = FEE_STRUCTURE_ESTIMATES[selectedFeeGradeIndex];
  const annualTuition = selectedGradeFee.annualTotal;
  const annualKit = selectedGradeFee.kitFee;
  const calculatedBus = includeTransportInFee ? transportRouteFee : 0;
  const totalEstimatedCost = annualTuition + annualKit + calculatedBus;

  return (
    <section id="admissions" className="py-16 lg:py-20 bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white border-b border-amber-500/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <GraduationCap className="w-4 h-4 text-amber-400" />
            <span>Academic Session 2026-27 Online Portal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Admissions & Enrollment <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
              Playgroup to Grade XII (Science & Commerce)
            </span>
          </h2>
          <p className="text-blue-100/80 text-sm sm:text-base mt-3 leading-relaxed">
            Experience a streamlined, 100% transparent admission process backed by the Podar Zero-Donation policy. Apply online, download official forms, or calculate term fees.
          </p>
        </div>

        {/* Admissions Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            onClick={() => setActiveTab('form')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border ${
              activeTab === 'form'
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 font-extrabold border-amber-300 shadow-lg shadow-amber-500/20 scale-105'
                : 'bg-blue-900/40 text-blue-200 hover:text-white hover:bg-blue-900/80 border-blue-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Online Application Form</span>
          </button>

          <button
            onClick={() => setActiveTab('steps')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border ${
              activeTab === 'steps'
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 font-extrabold border-amber-300 shadow-lg shadow-amber-500/20 scale-105'
                : 'bg-blue-900/40 text-blue-200 hover:text-white hover:bg-blue-900/80 border-blue-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>4-Step Admission Roadmap</span>
          </button>

          <button
            onClick={() => setActiveTab('downloads')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border ${
              activeTab === 'downloads'
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 font-extrabold border-amber-300 shadow-lg shadow-amber-500/20 scale-105'
                : 'bg-blue-900/40 text-blue-200 hover:text-white hover:bg-blue-900/80 border-blue-800'
            }`}
          >
            <FileDown className="w-4 h-4" />
            <span>Downloadable Forms</span>
          </button>

          <button
            onClick={() => setActiveTab('fee-calculator')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border ${
              activeTab === 'fee-calculator'
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 font-extrabold border-amber-300 shadow-lg shadow-amber-500/20 scale-105'
                : 'bg-blue-900/40 text-blue-200 hover:text-white hover:bg-blue-900/80 border-blue-800'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>Fee & Transport Estimator</span>
          </button>

          <button
            onClick={() => setActiveTab('documents')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border ${
              activeTab === 'documents'
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 font-extrabold border-amber-300 shadow-lg shadow-amber-500/20 scale-105'
                : 'bg-blue-900/40 text-blue-200 hover:text-white hover:bg-blue-900/80 border-blue-800'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>Required Documents</span>
          </button>
        </div>

        {/* TAB 1: Online Application Wizard */}
        {activeTab === 'form' && (
          <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl max-w-4xl mx-auto backdrop-blur-md">
            
            {!applicationSubmitted ? (
              <div>
                {/* Progress Steps Header */}
                <div className="mb-8">
                  <div className="flex items-center justify-between relative">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-blue-800 -z-0" />
                    <div 
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-amber-400 transition-all duration-300 -z-0"
                      style={{ width: `${((step - 1) / 3) * 100}%` }}
                    />

                    {[
                      { num: 1, title: "Student Info" },
                      { num: 2, title: "Parent Details" },
                      { num: 3, title: "Preferences" },
                      { num: 4, title: "Review & Submit" },
                    ].map((s) => (
                      <div key={s.num} className="relative z-10 flex flex-col items-center">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                          step >= s.num
                            ? 'bg-amber-400 text-blue-950 font-extrabold shadow-md'
                            : 'bg-blue-950 text-blue-300 border border-blue-700'
                        }`}>
                          {s.num}
                        </div>
                        <span className="text-[11px] font-semibold text-blue-200 mt-1 hidden sm:block">
                          {s.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* STEP 1: Student Information */}
                {step === 1 && (
                  <form onSubmit={handleNextStep} className="space-y-4">
                    <div className="border-b border-blue-800 pb-3">
                      <h3 className="text-lg font-serif font-bold text-white">Step 1: Student Particulars</h3>
                      <p className="text-xs text-blue-200">Enter the applicant's official name and date of birth as per birth certificate.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Student's Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.studentName}
                          onChange={(e) => handleInputChange('studentName', e.target.value)}
                          placeholder="e.g. Aarav Patel"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Date of Birth *
                        </label>
                        <input
                          type="date"
                          required
                          value={formData.dob}
                          onChange={(e) => handleInputChange('dob', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Gender *
                        </label>
                        <select
                          value={formData.gender}
                          onChange={(e) => handleInputChange('gender', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Grade Applying For *
                        </label>
                        <select
                          value={formData.gradeApplying}
                          onChange={(e) => handleInputChange('gradeApplying', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        >
                          {gradeOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-sm transition-all cursor-pointer flex items-center gap-2 shadow-md"
                      >
                        <span>Continue to Parent Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 2: Parent/Guardian Details */}
                {step === 2 && (
                  <form onSubmit={handleNextStep} className="space-y-4">
                    <div className="border-b border-blue-800 pb-3">
                      <h3 className="text-lg font-serif font-bold text-white">Step 2: Parent / Guardian Details</h3>
                      <p className="text-xs text-blue-200">Provide verified contact details for admission counseling and communication.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Parent / Guardian Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.parentName}
                          onChange={(e) => handleInputChange('parentName', e.target.value)}
                          placeholder="e.g. Rajesh Patel"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Relationship to Student *
                        </label>
                        <select
                          value={formData.relationship}
                          onChange={(e) => handleInputChange('relationship', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        >
                          <option value="Father">Father</option>
                          <option value="Mother">Mother</option>
                          <option value="Legal Guardian">Legal Guardian</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Primary Mobile Number (WhatsApp) *
                        </label>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="e.g. 9876543210"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="e.g. rajesh.patel@gmail.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Residential Address *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          placeholder="e.g. 402, Shivalik Heights, GIDC, Ankleshwar"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-4 py-2.5 rounded-xl border border-blue-700 text-blue-200 text-sm font-semibold hover:bg-blue-900 cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-sm transition-all cursor-pointer flex items-center gap-2 shadow-md"
                      >
                        <span>Continue to Preferences</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 3: Preferences & Transport */}
                {step === 3 && (
                  <form onSubmit={handleNextStep} className="space-y-4">
                    <div className="border-b border-blue-800 pb-3">
                      <h3 className="text-lg font-serif font-bold text-white">Step 3: Academic History & Transport</h3>
                      <p className="text-xs text-blue-200">Provide past schooling details and your transport preferences.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Previous School Name (if applicable)
                        </label>
                        <input
                          type="text"
                          value={formData.currentSchool}
                          onChange={(e) => handleInputChange('currentSchool', e.target.value)}
                          placeholder="e.g. Little Flower School Ankleshwar"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          City / Residential Area *
                        </label>
                        <select
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        >
                          <option value="Ankleshwar GIDC">Ankleshwar GIDC</option>
                          <option value="Ankleshwar City / Station">Ankleshwar City / Station</option>
                          <option value="Rajpipla Road / NH-8">Rajpipla Road / NH-8</option>
                          <option value="Bharuch Zadeshwar">Bharuch Zadeshwar</option>
                          <option value="Bharuch Link Road / Bholav">Bharuch Link Road / Bholav</option>
                          <option value="Valia / Netrang">Valia / Netrang</option>
                          <option value="Hansot">Hansot</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2 p-4 rounded-2xl bg-blue-950 border border-amber-400/30 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xs font-bold text-white">School Bus Transport Service Required?</div>
                            <div className="text-[11px] text-blue-300">Equipped with real-time GPS, dual CCTV & female attendants</div>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.requiresTransport}
                              onChange={(e) => handleInputChange('requiresTransport', e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-blue-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-400"></div>
                          </label>
                        </div>

                        {formData.requiresTransport && (
                          <div>
                            <label className="block text-xs font-semibold text-blue-200 mb-1">
                              Preferred Pickup Stop / Landmark:
                            </label>
                            <input
                              type="text"
                              value={formData.preferredPickupPoint}
                              onChange={(e) => handleInputChange('preferredPickupPoint', e.target.value)}
                              placeholder="e.g. Jaldhara Chowk, Rajpipla Chokdi, or Bholav Circle"
                              className="w-full px-3.5 py-2 rounded-xl border border-blue-700 bg-blue-900 text-white text-xs focus:outline-none focus:border-amber-400"
                            />
                          </div>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-blue-200 mb-1">
                          Special Interests / Notes (Optional)
                        </label>
                        <input
                          type="text"
                          value={formData.additionalNotes}
                          onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                          placeholder="e.g. Interested in Robotics Club, Football, or Olympiad Coaching"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-blue-700 bg-blue-950 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-4 py-2.5 rounded-xl border border-blue-700 text-blue-200 text-sm font-semibold hover:bg-blue-900 cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-sm transition-all cursor-pointer flex items-center gap-2 shadow-md"
                      >
                        <span>Review Application</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 4: Review & Final Submission */}
                {step === 4 && (
                  <form onSubmit={handleFinalSubmit} className="space-y-5">
                    <div className="border-b border-blue-800 pb-3">
                      <h3 className="text-lg font-serif font-bold text-white">Step 4: Review & Confirm Online Submission</h3>
                      <p className="text-xs text-blue-200">Please verify the submitted details below before final generation of registration slip.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-blue-950 border border-amber-400/30 text-xs">
                      <div>
                        <span className="text-blue-300 font-medium">Student Name:</span>
                        <p className="font-bold text-white text-sm">{formData.studentName}</p>
                      </div>
                      <div>
                        <span className="text-blue-300 font-medium">Applying For:</span>
                        <p className="font-bold text-amber-400 text-sm">{formData.gradeApplying}</p>
                      </div>
                      <div>
                        <span className="text-blue-300 font-medium">Date of Birth:</span>
                        <p className="font-semibold text-blue-100">{formData.dob} ({formData.gender})</p>
                      </div>
                      <div>
                        <span className="text-blue-300 font-medium">Parent Contact:</span>
                        <p className="font-semibold text-blue-100">{formData.parentName} ({formData.relationship}) - {formData.phone}</p>
                      </div>
                      <div>
                        <span className="text-blue-300 font-medium">Email:</span>
                        <p className="font-semibold text-blue-100">{formData.email}</p>
                      </div>
                      <div>
                        <span className="text-blue-300 font-medium">Address & Transport:</span>
                        <p className="font-semibold text-blue-100">
                          {formData.city} | Bus: {formData.requiresTransport ? `Yes (${formData.preferredPickupPoint})` : 'Self-Commute'}
                        </p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-blue-950 border border-amber-400/40 flex items-start gap-2.5 text-xs text-amber-300">
                      <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Podar Zero Donation Assurance:</span> No donation or capitation fees are accepted at any stage. Admissions are strictly granted on merit and seat availability.
                      </div>
                    </div>

                    <div className="pt-2 flex justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-4 py-2.5 rounded-xl border border-blue-700 text-blue-200 text-sm font-semibold hover:bg-blue-900 cursor-pointer"
                      >
                        ← Edit Details
                      </button>
                      <button
                        type="submit"
                        className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:brightness-110 text-blue-950 font-bold text-sm shadow-xl flex items-center gap-2 cursor-pointer border border-amber-300"
                      >
                        <Sparkles className="w-4 h-4 text-blue-950" />
                        <span>Submit Application for 2026-27</span>
                      </button>
                    </div>
                  </form>
                )}

              </div>
            ) : (
              /* Success / Registration Slip View */
              <div className="text-center py-6 space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Application Submitted Successfully
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    Welcome to the Podar Family!
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-200 max-w-lg mx-auto">
                    Your provisional application reference number is: <br />
                    <span className="text-xl font-black text-amber-400 tracking-wider">{generatedAppId}</span>
                  </p>
                </div>

                {/* Printable Slip Card */}
                <div className="p-6 rounded-2xl bg-blue-950 border border-amber-400/40 text-left max-w-xl mx-auto space-y-3 text-xs shadow-inner">
                  <div className="flex items-center justify-between border-b border-blue-800 pb-2">
                    <span className="font-bold text-amber-400 uppercase">PODAR WORLD SCHOOL ANKLESHWAR</span>
                    <span className="font-mono text-blue-200">CBSE Affil. 430377</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-blue-100">
                    <div><span className="text-blue-300">Student:</span> <strong className="text-white">{formData.studentName}</strong></div>
                    <div><span className="text-blue-300">Class:</span> <strong className="text-amber-400">{formData.gradeApplying}</strong></div>
                    <div><span className="text-blue-300">Parent:</span> <strong>{formData.parentName} ({formData.phone})</strong></div>
                    <div><span className="text-blue-300">Date:</span> <strong>{new Date().toLocaleDateString('en-IN')}</strong></div>
                  </div>

                  <div className="border-t border-blue-800 pt-2 text-[11px] text-blue-200 space-y-1">
                    <p className="font-semibold text-amber-300">Next Action Steps:</p>
                    <p>1. Our Admissions Officer will contact you within 24 business hours to schedule a campus interaction slot.</p>
                    <p>2. Please bring original birth certificate, Aadhaar card, past report cards, and 3 passport photos for physical verification.</p>
                    <p>3. School Desk: Near Rajpipla Cross Road, NH-8 Ankleshwar | Call: +91 72010 48000 / 49000.</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handlePrintSlip}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs flex items-center gap-2 cursor-pointer shadow"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print / Save Admission Slip</span>
                  </button>
                  <button
                    onClick={() => {
                      setApplicationSubmitted(false);
                      setStep(1);
                    }}
                    className="px-5 py-2.5 rounded-xl border border-blue-700 hover:bg-blue-900 text-blue-200 font-semibold text-xs cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 2: 4-Step Admission Roadmap */}
        {activeTab === 'steps' && (
          <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl max-w-4xl mx-auto backdrop-blur-md space-y-8">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                Seamless & Transparent
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                The 4-Step Admission Journey
              </h3>
              <p className="text-xs text-blue-200 mt-2">
                We make your child's enrollment smooth, transparent, and respectful of your family's time.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  step: "01",
                  title: "Online Registration / Campus Visit",
                  desc: "Submit the online application form above or visit our campus reception on NH-8 to collect the comprehensive prospectus kit.",
                  tag: "Takes 5 mins",
                  action: "Apply Online"
                },
                {
                  step: "02",
                  title: "Parent & Child Interaction",
                  desc: "An informal, encouraging interaction with our senior academic coordinators to understand your child's innate passions, learning style, and developmental milestones.",
                  tag: "Zero-stress dialogue",
                  action: "Schedule Slot"
                },
                {
                  step: "03",
                  title: "Document Verification & Provisional Offer",
                  desc: "Submit photocopies of birth certificate, Aadhaar card, medical fitness form, and previous school transfer certificate (TC for Grade 2+).",
                  tag: "Transparent checklist",
                  action: "View Checklist"
                },
                {
                  step: "04",
                  title: "Fee Payment & Welcome Kit Handover",
                  desc: "Complete the term fee payment via online portal or at school accounts desk. Receive your child's Podar Innovation Kit, student ID badge, and bus pass.",
                  tag: "Zero Donations",
                  action: "Fee Estimator"
                }
              ].map((s) => (
                <div key={s.step} className="bg-blue-950/80 border border-amber-400/30 rounded-2xl p-6 relative overflow-hidden group hover:border-amber-400 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black text-amber-400 font-serif">STEP {s.step}</span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-900 text-amber-300 border border-amber-400/30">
                      {s.tag}
                    </span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-white">{s.title}</h4>
                  <p className="text-xs text-blue-200/90 mt-2 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 text-center">
              <button
                onClick={() => setActiveTab('form')}
                className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs sm:text-sm transition-all shadow-md"
              >
                Begin Step 1: Online Application Now →
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: Downloadable Forms */}
        {activeTab === 'downloads' && (
          <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl max-w-4xl mx-auto backdrop-blur-md space-y-6">
            <div className="border-b border-blue-800 pb-4">
              <h3 className="text-2xl font-serif font-bold text-white">Official Downloadable Admission Forms</h3>
              <p className="text-xs text-blue-200 mt-1">Download, fill offline, or print official Podar World School forms for session 2026-27.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DOWNLOADABLE_ADMISSION_FORMS.map((doc) => (
                <div key={doc.id} className="bg-blue-950/80 border border-amber-400/30 hover:border-amber-400 rounded-2xl p-5 flex flex-col justify-between transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                        {doc.format} • {doc.fileSize}
                      </span>
                      <FileDown className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <h4 className="text-sm font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
                      {doc.title}
                    </h4>
                    <p className="text-xs text-blue-200/90 mt-1.5 leading-relaxed">
                      {doc.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-blue-800/80 flex items-center justify-between">
                    <span className="text-[11px] text-blue-300 font-medium">Session 2026-27</span>
                    <button
                      onClick={() => setDownloadModalDoc(doc)}
                      className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Fee & Transport Estimator */}
        {activeTab === 'fee-calculator' && (
          <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl max-w-4xl mx-auto backdrop-blur-md">
            <div className="border-b border-blue-800 pb-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-2xl font-serif font-bold text-white">Interactive Tuition & Transport Fee Estimator</h3>
                <p className="text-xs text-blue-200">Transparent, FRC-compliant estimate for the 2026-27 academic session.</p>
              </div>
              <span className="text-xs font-bold text-blue-950 bg-amber-400 px-3 py-1 rounded-full shadow">
                Zero Capitation Fee Guarantee
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Controls */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <label className="block text-xs font-bold text-blue-200 mb-1.5">
                    Select Grade / Educational Level:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {FEE_STRUCTURE_ESTIMATES.map((f, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedFeeGradeIndex(idx)}
                        className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer ${
                          selectedFeeGradeIndex === idx
                            ? 'bg-amber-400 text-blue-950 border-amber-300 shadow-md font-extrabold'
                            : 'bg-blue-950/80 border-blue-800 text-blue-200 hover:bg-blue-900 hover:text-white'
                        }`}
                      >
                        <div className={`text-[10px] uppercase font-semibold ${selectedFeeGradeIndex === idx ? 'text-blue-900' : 'text-blue-400'}`}>
                          {f.category}
                        </div>
                        <div className="truncate">{f.grade}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Transport Route Option */}
                <div className="p-4 rounded-2xl bg-blue-950 border border-amber-400/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white">Include Safe GPS Bus Transport?</div>
                      <div className="text-[11px] text-blue-300">AC/Air-cooled buses with female attendant</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={includeTransportInFee}
                      onChange={(e) => setIncludeTransportInFee(e.target.checked)}
                      className="w-4 h-4 accent-amber-400 cursor-pointer"
                    />
                  </div>

                  {includeTransportInFee && (
                    <div>
                      <label className="block text-[11px] font-semibold text-blue-200 mb-1">
                        Select Route Zone:
                      </label>
                      <select
                        value={transportRouteFee}
                        onChange={(e) => setTransportRouteFee(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl border border-blue-700 bg-blue-900 text-white text-xs"
                      >
                        <option value={15000}>Zone A: Ankleshwar Local & GIDC (₹15,000 / yr)</option>
                        <option value={18000}>Zone B: Rajpipla Chokdi & Valia Road (₹18,000 / yr)</option>
                        <option value={21000}>Zone C: Bharuch City, Zadeshwar & Link Road (₹21,000 / yr)</option>
                        <option value={24000}>Zone D: Jhagadia / Hansot Belt (₹24,000 / yr)</option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="text-xs text-blue-300/80 leading-relaxed">
                  * Note: Tuition fees can be paid in 3 quarterly terms. Uniforms and stationery are provided at actuals. Easy online payment modes (UPI / Card / NetBanking / Cheque) available.
                </div>
              </div>

              {/* Right Summary Breakdown Card */}
              <div className="lg:col-span-5 bg-blue-950 text-white p-6 rounded-3xl space-y-4 shadow-2xl border-2 border-amber-400/40">
                <div className="flex items-center justify-between border-b border-blue-800 pb-3">
                  <span className="text-xs uppercase font-bold text-amber-400">Estimated Annual Investment</span>
                  <span className="text-[11px] text-blue-300">Academic Yr 2026-27</span>
                </div>

                <div className="space-y-2.5 text-xs text-blue-200">
                  <div className="flex justify-between">
                    <span>Grade Category:</span>
                    <span className="font-bold text-white">{selectedGradeFee.grade}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Annual Tuition Fee:</span>
                    <span className="font-semibold text-white">₹{annualTuition.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-blue-300 text-[11px]">
                    <span>(Term-wise breakdown):</span>
                    <span>3 Terms × ₹{selectedGradeFee.termFee.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Activity, Lab & Digital PIC Kit:</span>
                    <span className="font-semibold text-white">₹{annualKit.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Safe Bus Transport (Annual):</span>
                    <span className="font-semibold text-white">
                      {includeTransportInFee ? `₹${calculatedBus.toLocaleString('en-IN')}` : 'Not Opted'}
                    </span>
                  </div>

                  <div className="border-t border-blue-800 pt-3 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-white">Total Estimated:</span>
                    <span className="text-2xl font-black text-amber-400 font-serif">
                      ₹{totalEstimatedCost.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab('form')}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 text-blue-950 font-bold text-xs transition-all text-center cursor-pointer shadow-md"
                  >
                    Apply Online for this Grade
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 5: Required Documents & Eligibility */}
        {activeTab === 'documents' && (
          <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl max-w-4xl mx-auto backdrop-blur-md space-y-6">
            <div>
              <h3 className="text-2xl font-serif font-bold text-white">Mandatory Admission Documents Checklist</h3>
              <p className="text-xs text-blue-200 mt-1">Keep photocopies and originals ready during the physical verification interaction.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {REQUIRED_ADMISSION_DOCS.map((doc, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-blue-950 border border-amber-400/30 flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-amber-400 text-blue-950 font-bold shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{doc.name}</h4>
                    <p className="text-[11px] text-blue-200 mt-0.5">{doc.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-blue-950 border border-amber-400/40 text-xs text-blue-100 space-y-1.5">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <span>Age Criteria (as of 1st June of the academic year):</span>
              </div>
              <ul className="list-disc pl-5 space-y-0.5 text-[11px] text-blue-200">
                <li>Playgroup: 2 to 3 Years</li>
                <li>Nursery: 3 to 4 Years</li>
                <li>Junior KG: 4 to 5 Years</li>
                <li>Senior KG: 5 to 6 Years</li>
                <li>Grade 1: Minimum 6 Years completed</li>
              </ul>
            </div>
          </div>
        )}

      </div>

      {/* Download Simulation Modal */}
      {downloadModalDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-gradient-to-b from-blue-900 to-blue-950 border-2 border-amber-400 rounded-3xl max-w-md w-full p-6 text-white shadow-2xl relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-amber-400 text-blue-950 font-bold">
                <FileDown className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-amber-300">Ready to Download</span>
                <h4 className="text-base font-serif font-bold text-white">{downloadModalDoc.title}</h4>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-950 border border-blue-800 text-xs text-blue-200 space-y-2 mb-6">
              <p>{downloadModalDoc.description}</p>
              <div className="pt-2 border-t border-blue-800 flex justify-between text-[11px] text-amber-300 font-semibold">
                <span>File Format: {downloadModalDoc.format}</span>
                <span>Size: {downloadModalDoc.fileSize}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setDownloadModalDoc(null)}
                className="flex-1 py-2.5 rounded-xl border border-blue-700 text-blue-200 hover:bg-blue-900 text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Downloading ${downloadModalDoc.title} (Session 2026-27 PDF)...`);
                  setDownloadModalDoc(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 text-xs font-bold shadow-md"
              >
                Download Now
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
