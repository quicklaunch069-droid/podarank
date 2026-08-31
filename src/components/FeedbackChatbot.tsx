import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquareHeart,
  Send,
  Star,
  Sparkles,
  CheckCircle2,
  X,
  Bot,
  User,
  Clock,
  ShieldCheck,
  Building2,
  Bus,
  BookOpen,
  Trophy,
  HelpCircle,
  Minimize2
} from 'lucide-react';
import { INITIAL_FEEDBACK_DATA } from '../data/schoolData';
import { FeedbackSubmission } from '../types';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  actions?: { label: string; value: string }[];
  ticketId?: string;
}

export const FeedbackChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [feedbackList, setFeedbackList] = useState<FeedbackSubmission[]>(INITIAL_FEEDBACK_DATA);
  const [viewHistory, setViewHistory] = useState(false);

  // Flow State
  const [step, setStep] = useState<'greeting' | 'role' | 'category' | 'rating' | 'message' | 'contact' | 'completed'>('greeting');
  const [currentRole, setCurrentRole] = useState<FeedbackSubmission['role']>('Parent');
  const [currentCategory, setCurrentCategory] = useState<FeedbackSubmission['category']>('Academics');
  const [currentRating, setCurrentRating] = useState<number>(5);
  const [userMessage, setUserMessage] = useState<string>('');
  const [contactInfo, setContactInfo] = useState<string>('');
  const [userName, setUserName] = useState<string>('');

  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: "Namaste! Welcome to Podar World School Ankleshwar's Voice & Feedback Desk. Your honest thoughts help us continually uphold our pillars of Adarsh, Satya, Ahimsa, and Seva. How may we assist your feedback today?",
      timestamp: 'Just now',
      actions: [
        { label: 'Share Appreciation / Compliment', value: 'compliment' },
        { label: 'Academic or Teaching Feedback', value: 'academics' },
        { label: 'Bus & Transport Service', value: 'transport' },
        { label: 'Campus Safety & Infrastructure', value: 'infrastructure' },
        { label: 'General Suggestion / Grievance', value: 'suggestion' }
      ]
    }
  ]);

  const handleActionClick = (actionValue: string, label: string) => {
    // Add user message
    const newMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: label,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    let botResponse = '';
    let nextStep: typeof step = 'role';

    if (actionValue === 'transport') {
      setCurrentCategory('Bus & Transport');
    } else if (actionValue === 'academics') {
      setCurrentCategory('Academics');
    } else if (actionValue === 'infrastructure') {
      setCurrentCategory('Infrastructure & Safety');
    } else {
      setCurrentCategory('General Suggestion');
    }

    botResponse = `Understood! To record this appropriately, what is your relationship with Podar World School Ankleshwar?`;
    nextStep = 'role';

    setChatMessages((prev) => [
      ...prev,
      newMsg,
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: [
          { label: 'Parent / Guardian', value: 'Parent' },
          { label: 'Current Student', value: 'Student' },
          { label: 'Alumni', value: 'Alumni' },
          { label: 'Prospective Parent', value: 'Prospective Parent' },
          { label: 'Visitor / Community Member', value: 'Visitor' }
        ]
      }
    ]);
    setStep(nextStep);
  };

  const handleRoleSelect = (roleVal: string) => {
    setCurrentRole(roleVal as FeedbackSubmission['role']);
    const newMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: `I am a ${roleVal}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const botMsg: Message = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: `Thank you. On a scale of 1 to 5 stars, how would you rate your overall experience with our school's ${currentCategory}?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, newMsg, botMsg]);
    setStep('rating');
  };

  const handleRatingSelect = (rating: number) => {
    setCurrentRating(rating);
    const newMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: `Rated ${rating} out of 5 Stars ${'★'.repeat(rating)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const botMsg: Message = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: `We appreciate your rating! Please type your detailed feedback, suggestion, or query in the box below so our leadership and principal can review it.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, newMsg, botMsg]);
    setStep('message');
  };

  const handleSubmitText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userMessage.trim()) return;

    const userText = userMessage.trim();
    setUserMessage('');

    if (step === 'message') {
      const newMsg: Message = {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: userText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const botMsg: Message = {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: `Got it. Lastly, please provide your Name and optional Contact (Phone or Email) if you'd like our Principal or Administrative Office to revert with an update:`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages((prev) => [...prev, newMsg, botMsg]);
      setStep('contact');
    } else if (step === 'contact') {
      const generatedTicket = `PWS-FB-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      const newSubmission: FeedbackSubmission = {
        id: generatedTicket,
        name: userText.split(',')[0] || userName || 'Parent Contributor',
        role: currentRole,
        category: currentCategory,
        rating: currentRating,
        message: chatMessages.find(m => m.sender === 'user' && m.id.startsWith('u-'))?.text || userText,
        phoneOrEmail: userText,
        timestamp: 'Just now',
        status: 'Received',
        resolutionNotes: 'Assigned to Principal & School Quality Committee.'
      };

      setFeedbackList((prev) => [newSubmission, ...prev]);

      const userMsg: Message = {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: userText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const finalBotMsg: Message = {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: `Thank you for sharing your valuable voice! Your feedback has been officially logged under Ticket ID: ${generatedTicket}. Our school leadership reviews all submissions under our Saroj Ganesh Podar Trust quality standards.`,
        ticketId: generatedTicket,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages((prev) => [...prev, userMsg, finalBotMsg]);
      setStep('completed');
    }
  };

  const handleResetChat = () => {
    setStep('greeting');
    setChatMessages([
      {
        id: `m-${Date.now()}`,
        sender: 'bot',
        text: "Namaste! Welcome back to Podar World School Ankleshwar's Voice & Feedback Desk. How may we assist your feedback today?",
        timestamp: 'Just now',
        actions: [
          { label: 'Share Appreciation / Compliment', value: 'compliment' },
          { label: 'Academic or Teaching Feedback', value: 'academics' },
          { label: 'Bus & Transport Service', value: 'transport' },
          { label: 'Campus Safety & Infrastructure', value: 'infrastructure' },
          { label: 'General Suggestion / Grievance', value: 'suggestion' }
        ]
      }
    ]);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          id="btn-open-feedback-desk"
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 px-5 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-blue-950 font-bold text-sm shadow-2xl shadow-amber-500/30 border-2 border-amber-300 hover:brightness-105 transition-all group"
        >
          <div className="relative">
            <MessageSquareHeart className="w-5 h-5 text-blue-950" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-950 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-900 rounded-full" />
          </div>
          <span className="tracking-wide">Feedback & Grievance Desk</span>
        </motion.button>
      </div>

      {/* Interactive Chatbot Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="bg-slate-900 border-2 border-amber-400/80 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-md h-[90vh] sm:h-[620px] flex flex-col shadow-2xl overflow-hidden relative text-white"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 px-5 py-4 border-b border-amber-400/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-amber-500 text-blue-950 flex items-center justify-center font-bold shadow-md">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm text-white flex items-center gap-1.5">
                      Podar Voice Assistant
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </h3>
                    <p className="text-[11px] text-amber-300 font-medium">
                      PWS Ankleshwar Feedback Desk
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setViewHistory(!viewHistory)}
                    className="px-2.5 py-1 text-xs rounded-lg bg-blue-900/60 hover:bg-blue-800 text-amber-300 border border-amber-400/30 transition-colors"
                  >
                    {viewHistory ? 'Chat' : 'Recent Log'}
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-full hover:bg-blue-800/80 text-blue-200 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Chat View or Recent Submissions View */}
              {viewHistory ? (
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-blue-950/40">
                  <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Parent & Community Feedback Log</span>
                  </div>
                  {feedbackList.map((fb) => (
                    <div
                      key={fb.id}
                      className="bg-blue-900/40 border border-blue-800 rounded-xl p-3.5 text-xs text-blue-100"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-amber-300">{fb.name}</span>
                        <span className="text-[10px] text-blue-300">{fb.timestamp}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded bg-blue-950 text-amber-400 font-semibold text-[10px]">
                          {fb.category}
                        </span>
                        <span className="text-amber-400 font-bold">
                          {'★'.repeat(fb.rating)}
                        </span>
                        <span className="text-[10px] text-emerald-400 ml-auto font-medium">
                          ✓ {fb.status}
                        </span>
                      </div>
                      <p className="text-blue-200/90 leading-relaxed italic">
                        "{fb.message}"
                      </p>
                      {fb.resolutionNotes && (
                        <div className="mt-2 pt-2 border-t border-blue-800/60 text-[11px] text-blue-300">
                          <span className="text-amber-400 font-semibold">Action: </span>
                          {fb.resolutionNotes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                /* Chat Flow Body */
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-blue-950/80 via-slate-900 to-blue-950/90">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-md ${
                          msg.sender === 'user'
                            ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-blue-950 font-medium rounded-tr-none'
                            : 'bg-blue-900/60 border border-amber-400/30 text-blue-50 rounded-tl-none'
                        }`}
                      >
                        <p>{msg.text}</p>

                        {msg.ticketId && (
                          <div className="mt-3 p-2.5 bg-blue-950/90 rounded-xl border border-amber-400/60 text-center">
                            <div className="text-[10px] text-amber-300 uppercase font-bold tracking-wider">
                              Official Feedback Token
                            </div>
                            <div className="text-base font-mono font-bold text-amber-400 tracking-wider">
                              {msg.ticketId}
                            </div>
                            <div className="text-[10px] text-blue-300 mt-0.5">
                              Estimated Review: Within 24-48 Working Hours
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Interactive Action Chips */}
                      {msg.actions && step === 'greeting' && (
                        <div className="flex flex-wrap gap-1.5 mt-2.5 max-w-[95%]">
                          {msg.actions.map((act) => (
                            <button
                              key={act.value}
                              onClick={() => handleActionClick(act.value, act.label)}
                              className="text-xs px-3 py-1.5 rounded-lg bg-blue-900/80 hover:bg-amber-400 hover:text-blue-950 text-blue-200 border border-blue-700 hover:border-amber-400 transition-all font-medium"
                            >
                              {act.label}
                            </button>
                          ))}
                        </div>
                      )}

                      {msg.actions && step === 'role' && (
                        <div className="flex flex-wrap gap-1.5 mt-2.5 max-w-[95%]">
                          {msg.actions.map((act) => (
                            <button
                              key={act.value}
                              onClick={() => handleRoleSelect(act.value)}
                              className="text-xs px-3 py-1.5 rounded-lg bg-blue-900/80 hover:bg-amber-400 hover:text-blue-950 text-blue-200 border border-blue-700 hover:border-amber-400 transition-all font-medium"
                            >
                              {act.label}
                            </button>
                          ))}
                        </div>
                      )}

                      <span className="text-[10px] text-blue-400/80 mt-1 px-1">
                        {msg.timestamp}
                      </span>
                    </div>
                  ))}

                  {/* Interactive Star Rating Selector */}
                  {step === 'rating' && (
                    <div className="bg-blue-900/50 border border-amber-400/50 rounded-2xl p-4 text-center">
                      <p className="text-xs text-amber-300 font-semibold mb-3">
                        Select Star Rating for {currentCategory}:
                      </p>
                      <div className="flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => handleRatingSelect(star)}
                            className="p-2 rounded-xl bg-blue-950/80 hover:bg-amber-400 text-amber-400 hover:text-blue-950 transition-all text-xl"
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 'completed' && (
                    <div className="text-center pt-2">
                      <button
                        onClick={handleResetChat}
                        className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-amber-300 text-xs font-bold border border-amber-400/40 transition-colors"
                      >
                        Submit Another Feedback / Query
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Chat Input Bar */}
              {(step === 'message' || step === 'contact') && !viewHistory && (
                <form
                  onSubmit={handleSubmitText}
                  className="p-3 bg-blue-950 border-t border-amber-400/30 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={userMessage}
                    onChange={(e) => setUserMessage(e.target.value)}
                    placeholder={
                      step === 'message'
                        ? 'Type your feedback or thoughts...'
                        : 'Your Name & Phone/Email...'
                    }
                    className="flex-1 bg-blue-900/60 border border-blue-700/80 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder-blue-300/60 focus:outline-none focus:border-amber-400"
                    autoFocus
                  />
                  <button
                    type="submit"
                    disabled={!userMessage.trim()}
                    className="p-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 font-bold disabled:opacity-50 hover:brightness-110 transition-all"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
