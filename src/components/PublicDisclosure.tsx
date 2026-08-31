import React, { useState } from 'react';
import { 
  FileCheck, 
  ShieldCheck, 
  Download, 
  Eye, 
  CheckCircle2, 
  Search, 
  School
} from 'lucide-react';
import { PUBLIC_DISCLOSURE_DATA, SCHOOL_INFO } from '../data/schoolData';
import { PublicDisclosureDoc } from '../types';

export const PublicDisclosure: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [previewDoc, setPreviewDoc] = useState<PublicDisclosureDoc | null>(null);

  const categories = ['All', 'Affiliation & Legal', 'Building & Safety', 'Academic & Results', 'Staff & Infrastructure'];

  const filteredDocs = PUBLIC_DISCLOSURE_DATA.filter((doc) => {
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
    const matchesSearch = 
      doc.documentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.issueAuthority.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="disclosure" className="py-16 lg:py-20 bg-gradient-to-b from-blue-950 via-slate-900 to-blue-950 text-white border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>CBSE Regulatory Compliance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Mandatory Public Disclosure <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
              CBSE Affiliation No. {SCHOOL_INFO.affiliationNo}
            </span>
          </h2>
          <p className="text-blue-100/80 text-sm sm:text-base mt-4 leading-relaxed">
            In strict adherence to the Central Board of Secondary Education (CBSE) guidelines and Right to Information norms, all official certificates, affiliation grants, safety compliances, and committee structures are published transparently.
          </p>
        </div>

        {/* General Information Card */}
        <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 mb-8 shadow-2xl backdrop-blur-md">
          <h3 className="text-lg font-serif font-bold text-white mb-4 flex items-center gap-2">
            <School className="w-5 h-5 text-amber-400" />
            <span>Section A: Institutional General Information</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="bg-blue-950/80 p-3.5 rounded-xl border border-amber-400/30">
              <span className="text-blue-300 font-medium">School Name:</span>
              <p className="font-bold text-white mt-0.5">{SCHOOL_INFO.name}</p>
            </div>
            <div className="bg-blue-950/80 p-3.5 rounded-xl border border-amber-400/30">
              <span className="text-blue-300 font-medium">CBSE Affiliation Number:</span>
              <p className="font-bold text-amber-400 mt-0.5">{SCHOOL_INFO.affiliationNo} (Sr. Secondary)</p>
            </div>
            <div className="bg-blue-950/80 p-3.5 rounded-xl border border-amber-400/30">
              <span className="text-blue-300 font-medium">CBSE School Code:</span>
              <p className="font-bold text-white mt-0.5">{SCHOOL_INFO.schoolCode}</p>
            </div>
            <div className="bg-blue-950/80 p-3.5 rounded-xl border border-amber-400/30">
              <span className="text-blue-300 font-medium">Managing Trust:</span>
              <p className="font-bold text-white mt-0.5">{SCHOOL_INFO.trustName}</p>
            </div>
            <div className="bg-blue-950/80 p-3.5 rounded-xl border border-amber-400/30">
              <span className="text-blue-300 font-medium">Principal & Qualifications:</span>
              <p className="font-bold text-white mt-0.5">{SCHOOL_INFO.principal.name}, {SCHOOL_INFO.principal.qualifications}</p>
            </div>
            <div className="bg-blue-950/80 p-3.5 rounded-xl border border-amber-400/30">
              <span className="text-blue-300 font-medium">Official Contact Email:</span>
              <p className="font-bold text-white mt-0.5">{SCHOOL_INFO.contact.emailGeneral}</p>
            </div>
            <div className="bg-blue-950/80 p-3.5 rounded-xl border border-amber-400/30 col-span-1 sm:col-span-2">
              <span className="text-blue-300 font-medium">Complete Campus Address:</span>
              <p className="font-bold text-white mt-0.5">
                {SCHOOL_INFO.address.line1}, {SCHOOL_INFO.address.highway}, {SCHOOL_INFO.address.city}, {SCHOOL_INFO.address.district} - {SCHOOL_INFO.address.pincode}
              </p>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-amber-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search document, e.g. Fire NOC, Building Safety..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-amber-400/40 text-xs bg-blue-950 text-white placeholder-blue-300/60 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-amber-400 text-blue-950 border-amber-300 font-extrabold shadow-md'
                    : 'bg-blue-950/80 text-blue-200 border-blue-800 hover:text-white hover:bg-blue-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Documents Table / Grid */}
        <div className="bg-gradient-to-b from-blue-900/90 to-blue-950/90 border-2 border-amber-400/40 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-blue-950 text-amber-300 font-bold border-b border-blue-800 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 w-12 text-center">Sr.</th>
                  <th className="py-3.5 px-4">Document / Information Title</th>
                  <th className="py-3.5 px-4 hidden md:table-cell">Issuing Authority</th>
                  <th className="py-3.5 px-4 hidden sm:table-cell">Validity / Period</th>
                  <th className="py-3.5 px-4 text-center">Compliance Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-900">
                {filteredDocs.map((doc) => (
                  <tr key={doc.srNo} className="hover:bg-blue-900/40 transition-colors">
                    <td className="py-3.5 px-4 text-center font-bold text-amber-400">
                      {doc.srNo}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-white">
                      <div>{doc.documentName}</div>
                      <div className="text-[11px] text-blue-300 font-normal mt-0.5">{doc.details}</div>
                    </td>
                    <td className="py-3.5 px-4 text-blue-200 hidden md:table-cell">
                      {doc.issueAuthority}
                    </td>
                    <td className="py-3.5 px-4 text-blue-200 hidden sm:table-cell">
                      <span className="px-2 py-0.5 rounded bg-blue-950 border border-blue-800 text-[11px]">
                        {doc.validity}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-950 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {doc.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setPreviewDoc(doc)}
                          className="p-2 rounded-lg bg-blue-950 border border-amber-400/40 text-amber-300 hover:bg-amber-400 hover:text-blue-950 transition-colors cursor-pointer"
                          title="Preview Document Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            const blob = new Blob([`Official CBSE Certified Document: ${doc.documentName}\nSchool: Podar World School Ankleshwar (Affiliation 430377)\nAuthority: ${doc.issueAuthority}\nValidity: ${doc.validity}\nStatus: ${doc.status}`], { type: 'text/plain' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `${doc.documentName.replace(/[^a-zA-Z0-9]/g, '_')}_Affiliation_430377.txt`;
                            a.click();
                            URL.revokeObjectURL(url);
                          }}
                          className="p-2 rounded-lg bg-amber-400 text-blue-950 hover:bg-amber-300 font-bold transition-colors cursor-pointer"
                          title="Download Certified Copy"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Document Preview Modal */}
        {previewDoc && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-gradient-to-b from-blue-900 to-blue-950 border-2 border-amber-400 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-2xl text-white">
              <div className="flex items-start justify-between border-b border-blue-800 pb-3">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-amber-400" />
                  <h4 className="font-serif font-bold text-white text-base">{previewDoc.documentName}</h4>
                </div>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="text-blue-300 hover:text-white text-lg font-bold p-1 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs text-blue-100">
                <div>
                  <span className="text-blue-300 font-medium">Specification / Details:</span>
                  <p className="font-semibold text-white mt-0.5">{previewDoc.details}</p>
                </div>
                <div>
                  <span className="text-blue-300 font-medium">Issuing Authority:</span>
                  <p className="font-semibold text-white mt-0.5">{previewDoc.issueAuthority}</p>
                </div>
                <div>
                  <span className="text-blue-300 font-medium">Validity Period:</span>
                  <p className="font-semibold text-emerald-300 mt-0.5">{previewDoc.validity}</p>
                </div>
                <div className="p-3 rounded-xl bg-blue-950 border border-blue-800 text-[11px] text-blue-200">
                  Document Reference: CBSE/AFF/430377/ANKL-SAROJ-TRUST/SEC-A
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="px-4 py-2 rounded-xl border border-blue-700 text-xs font-semibold text-blue-200 hover:bg-blue-900 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const blob = new Blob([`Official CBSE Certified Document: ${previewDoc.documentName}\nSchool: Podar World School Ankleshwar (Affiliation 430377)\nAuthority: ${previewDoc.issueAuthority}\nValidity: ${previewDoc.validity}\nStatus: ${previewDoc.status}`], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${previewDoc.documentName.replace(/[^a-zA-Z0-9]/g, '_')}_Affiliation_430377.txt`;
                    a.click();
                    URL.revokeObjectURL(url);
                    setPreviewDoc(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Certified Copy</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
