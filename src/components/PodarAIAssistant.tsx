import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  X
} from 'lucide-react';
import { SCHOOL_INFO, FAQ_DATA, BUS_ROUTES, FEE_STRUCTURE_ESTIMATES } from '../data/schoolData';

interface PodarAIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  quickActions?: { label: string; action: () => void }[];
}

export const PodarAIAssistant: React.FC<PodarAIAssistantProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenInquiry
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: `Namaste! I am **Podar Mitra**, your official AI Counselor for **Podar World School Ankleshwar** (CBSE Affil. 430377).\n\nHow can I help you today? You can ask me about **2026-27 Admissions**, **Fees**, **CBSE Curriculum**, **Bus Routes in Ankleshwar & Bharuch**, **Timings**, or **Campus Facilities**.`,
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "What is the CBSE Affiliation & School Code?",
    "How to apply for 2026-27 Admissions?",
    "What are the school timings for Pre-Primary & Grades 1-12?",
    "Tell me about bus routes in Ankleshwar & Bharuch",
    "What streams are offered in Grades 11 and 12?",
    "What is the fee structure and donation policy?"
  ];

  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const generateAnswer = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes('affiliation') || q.includes('code') || q.includes('cbse') || q.includes('board')) {
      return `**CBSE Affiliation Details for Podar World School Ankleshwar:**\n• **Affiliation Number:** 430377 (Senior Secondary Level)\n• **School Code:** 10373\n• **Managing Trust:** Saroj Ganesh Podar Trust\n• **Curriculum:** Central Board of Secondary Education (CBSE), New Delhi\n• **Grades:** Playgroup up to Grade XII (Science & Commerce streams).`;
    }

    if (q.includes('admission') || q.includes('apply') || q.includes('2026') || q.includes('seat') || q.includes('process')) {
      return `**Admissions for Academic Session 2026-27 are currently open** from Playgroup to Grade XII:\n1. **Online Application:** You can submit the 4-step form directly on this website.\n2. **Documents Required:** Birth Certificate, Aadhaar Card, Previous School Report Cards, UDISE number, and 3 passport photos.\n3. **Zero Donation:** We strictly maintain a 100% transparent admission policy with zero capitation fees or deposits.\n4. **Campus Interaction:** Once submitted, our admissions team will schedule a friendly interaction for the student and parents.`;
    }

    if (q.includes('timing') || q.includes('time') || q.includes('hour') || q.includes('schedule')) {
      return `**Official School Timings:**\n• **Podar Jumbo Kids (Pre-Primary):** 8:30 AM – 12:30 PM (Monday to Friday)\n• **Primary & Secondary (Grades I to X):** 7:45 AM – 1:50 PM (Monday to Saturday)\n• **Senior Secondary (Grades XI & XII):** 7:45 AM – 2:15 PM (Monday to Saturday)\n• **Office & Admissions Desk:** 8:00 AM – 4:00 PM (Monday to Saturday, 2nd & 4th Sat closed).`;
    }

    if (q.includes('bus') || q.includes('transport') || q.includes('route') || q.includes('pickup') || q.includes('drop')) {
      return `**Safe Smart Bus Transport Network:**\n• We operate dedicated routes covering **Ankleshwar GIDC, Station Road, Rajpipla Chokdi, Bharuch Zadeshwar, Bholav, Link Road, Valia, and Hansot**.\n• **Safety Standards:** Every bus features live GPS telematics, dual CCTV cameras, speed governors, and a mandatory trained female attendant on duty.\n• You can explore exact route stops in the **Bus Routes** section.`;
    }

    if (q.includes('fee') || q.includes('cost') || q.includes('tuition') || q.includes('donation') || q.includes('installment')) {
      return `**Fee Structure & Policy (Session 2026-27):**\n• **Zero Donation Policy:** No capitation fees or donations are ever accepted.\n• **Tuition Fees:** Ranging transparently from ~₹55,500/year (Pre-Primary) to ~₹97,500/year (Commerce) and ~₹105,000/year (Science XI-XII), payable across 3 quarterly installments.\n• **Transport:** Optional zone-based bus service from ₹15,000 to ₹21,000/year.\n• You can use our interactive **Fee Estimator** on the Admissions page for exact calculations!`;
    }

    if (q.includes('principal') || q.includes('head') || q.includes('director') || q.includes('leader')) {
      return `**Principal of Podar World School Ankleshwar:**\n• **Name:** Mr. Ajit Hukkerikar (M.A., B.Ed.)\n• **Experience:** Over 30 years in premier education and school administration (17 years teaching, 13+ years leadership).\n• **Office Email:** principal.ankleshwar@podar.org\n• Mr. Hukkerikar leads the institution with an emphasis on 3D experiential learning, child-centric care, and character development.`;
    }

    if (q.includes('stream') || q.includes('subject') || q.includes('class 11') || q.includes('class 12') || q.includes('science') || q.includes('commerce')) {
      return `**Senior Secondary Streams Offered (Grades XI & XII):**\n1. **Science Stream:** Physics, Chemistry, Mathematics / Biology, English Core, Computer Science / Physical Education.\n2. **Commerce Stream:** Accountancy, Business Studies, Economics, English Core, Applied Mathematics / Informatics Practices / Physical Education.\n• All streams feature integrated competitive guidance (JEE/NEET/CUET/CA Foundation) and advanced laboratory mastery.`;
    }

    if (q.includes('contact') || q.includes('phone') || q.includes('number') || q.includes('address') || q.includes('location') || q.includes('where')) {
      return `**Campus Location & Contact Details:**\n• **Address:** Near Rajpipla Cross Road, Behind Varsha Hotel, NH-8, Ankleshwar, Gujarat 393002\n• **Admissions Hotline:** +91 72010 49000\n• **General Inquiries:** +91 72010 48000\n• **Email:** ankleshwar@podar.org / principal.ankleshwar@podar.org\n• **Landmark:** On NH-8 highway corridor near Rajpipla Chokdi.`;
    }

    if (q.includes('facility') || q.includes('lab') || q.includes('sports') || q.includes('3d') || q.includes('tech')) {
      return `**World-Class Campus Facilities:**\n• **3D Digital Classrooms & Augmented Reality (AR)** learning\n• **Composite Science Labs** (Physics, Chemistry, Biology)\n• **Next-Gen Computer & AI Robotics Lab** with Python & Scratch\n• **Resource Library** with 5,000+ books & digital e-library\n• **Multi-Sport Complex** (Basketball, Football, Cricket practice turf, Lawn Tennis, Badminton, Table Tennis, Chess)\n• **Podar Jumbo Kids Multi-Sensory Zone & Splash Pool**\n• **Infirmary & Wellness Center** with full-time registered nurse.`;
    }

    return `Thank you for asking! **Podar World School Ankleshwar** (CBSE Affiliation No. 430377, Est. 2016) is a premier institution managed by the Saroj Ganesh Podar Trust under the 97-year-old Podar Education Network.\n\nWe offer Playgroup to Grade XII (Science & Commerce) with 3D digital classrooms, GPS-monitored buses, and zero donation admissions.\n\nWould you like to **Apply for Admission 2026-27**, view the **Fee Structure**, or schedule a **Campus Tour**?`;
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const answer = generateAnswer(query);
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 400);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-gradient-to-b from-blue-900 to-blue-950 rounded-3xl w-full max-w-2xl h-[90vh] max-h-[640px] shadow-2xl border-2 border-amber-400 flex flex-col overflow-hidden text-white">
        
        {/* Chat Header */}
        <div className="bg-blue-950 p-4 sm:p-5 flex items-center justify-between border-b border-blue-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 flex items-center justify-center text-blue-950 font-bold shadow-md">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-white text-base">Podar Mitra AI</h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.2 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  Online
                </span>
              </div>
              <p className="text-xs text-blue-200">
                Official Virtual Counselor • Podar World School Ankleshwar (430377)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-blue-300 hover:text-white hover:bg-blue-900 transition-colors cursor-pointer"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-gradient-to-b from-blue-950/80 via-slate-900 to-blue-950/90">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                msg.sender === 'bot'
                  ? 'bg-amber-400 text-blue-950 shadow-md'
                  : 'bg-blue-800 text-white'
              }`}>
                {msg.sender === 'bot' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              <div className={`max-w-[82%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'bot'
                  ? 'bg-blue-950/90 text-blue-50 border border-amber-400/30 shadow-md'
                  : 'bg-amber-400 text-blue-950 font-bold shadow-md'
              }`}>
                <div className="whitespace-pre-line">
                  {msg.text}
                </div>
                <div className={`text-[10px] mt-1.5 text-right ${
                  msg.sender === 'bot' ? 'text-blue-300' : 'text-blue-950/80'
                }`}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-blue-300 text-xs pl-10">
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-bounce"></div>
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-bounce [animation-delay:0.4s]"></div>
              <span>Podar Mitra is drafting response...</span>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Suggested Quick Prompt Chips */}
        <div className="p-2.5 bg-blue-950 border-t border-blue-800 overflow-x-auto shrink-0 flex gap-1.5 no-scrollbar">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="px-3 py-1 rounded-lg bg-blue-900/80 hover:bg-amber-400 hover:text-blue-950 text-amber-300 border border-amber-400/30 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar & Actions */}
        <div className="p-3 sm:p-4 bg-blue-950 border-t border-blue-800 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about admissions, fees, timings, bus stops, syllabus..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-amber-400/40 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-blue-900/60 text-white placeholder-blue-300/60"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold disabled:opacity-50 transition-colors cursor-pointer shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Action Buttons */}
          <div className="flex items-center justify-between pt-2.5 text-[11px] text-blue-300">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => { onClose(); onOpenInquiry(); }}
                className="text-amber-400 font-bold hover:underline cursor-pointer"
              >
                Apply Online 2026-27 →
              </button>
              <button 
                onClick={() => { onClose(); onNavigate('transport'); }}
                className="text-blue-200 font-semibold hover:underline cursor-pointer"
              >
                View Bus Routes →
              </button>
            </div>
            <span>Affiliation: 430377</span>
          </div>
        </div>

      </div>
    </div>
  );
};
