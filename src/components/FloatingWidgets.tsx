import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import {
  ArrowUp,
  CalendarCheck,
  FlaskConical,
  MessageCircle,
  PhoneCall,
  Send,
  UserSearch,
  X,
} from 'lucide-react';
import { SMOOTH_EASE } from './MotionPrimitives';
import { SHOW_DOCTOR_DIRECTORY } from '../data/doctors';

interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  actionTo?: string;
}

export const FloatingWidgets: React.FC = () => {
  const navigate = useNavigate();
  const [chatOpen, setChatOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: 'Welcome to Simran Hospital Help Desk! How can we assist you today?',
    },
  ]);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      setScrollPct(v);
    });
    const onScroll = () => setShowBackTop(window.scrollY > 280);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('scroll', onScroll);
    };
  }, [scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickReply = (topic: 'appointment' | 'doctor' | 'packages' | 'emergency') => {
    if (topic === 'appointment') {
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: 'Book an Appointment' },
        {
          sender: 'bot',
          text: 'Schedule an OPD consultation online in under a minute.',
          actionLabel: 'Open Appointment Form',
          actionTo: '/book-an-appointment',
        },
      ]);
    } else if (topic === 'doctor') {
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: 'Find a Doctor' },
        {
          sender: 'bot',
          text: 'Browse 15+ specialists across Heart, Neuro, Ortho, Gastro, Maternity & more.',
          actionLabel: 'Browse Doctors Directory',
          actionTo: '/find-a-doctor',
        },
      ]);
    } else if (topic === 'packages') {
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: 'Health & Lab Packages' },
        {
          sender: 'bot',
          text: 'Explore Preventive, Cardiac, Gastro & Kidney screening packages starting at ₹2,199.',
          actionLabel: 'View Health Packages',
          actionTo: '/health-lab-packages',
        },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: '24x7 Emergency Help' },
        {
          sender: 'bot',
          text: 'For immediate Emergency or Trauma support, call +91 90655 17126.',
          actionLabel: 'View Emergency Centre',
          actionTo: '/centres-of-excellence/emergency-and-trauma-centre',
        },
      ]);
    }
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatInput('');
    const lower = trimmed.toLowerCase();
    let reply: ChatMessage = {
      sender: 'bot',
      text: 'Our patient coordinator is available at +91 90655 17126, or you can send us an inquiry directly.',
      actionLabel: 'Contact Patient Desk',
      actionTo: '/contact-us',
    };
    if (lower.includes('book') || lower.includes('appoint')) {
      reply = {
        sender: 'bot',
        text: 'Let’s get your consultation scheduled right away.',
        actionLabel: 'Book Appointment',
        actionTo: '/book-an-appointment',
      };
    } else if (lower.includes('doctor') || lower.includes('cardio') || lower.includes('ortho')) {
      reply = SHOW_DOCTOR_DIRECTORY
        ? {
            sender: 'bot',
            text: 'Check doctor OPD schedules and profiles in our directory.',
            actionLabel: 'Find a Doctor',
            actionTo: '/find-a-doctor',
          }
        : {
            sender: 'bot',
            text: 'Doctor profiles are updating soon. You can book a department OPD consultation directly online.',
            actionLabel: 'Book Appointment',
            actionTo: '/book-an-appointment',
          };
    } else if (lower.includes('lab') || lower.includes('package') || lower.includes('test')) {
      reply = {
        sender: 'bot',
        text: 'See our Preventive, Cardiac, Gastro & Kidney screening packages.',
        actionLabel: 'Health/Lab Packages',
        actionTo: '/health-lab-packages',
      };
    }
    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }, reply]);
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.min(Math.max(scrollPct, 0), 1));

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="w-80 sm:w-88 bg-white rounded-2xl shadow-2xl border border-black/8 overflow-hidden flex flex-col"
          >
            <div className="bg-[#006c28] text-white px-4 py-3.5 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Simran Help Desk</p>
                <p className="text-[11px] text-white/85">24x7 Patient Care Assistant</p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Close help desk"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 bg-[#f8fafb] max-h-60 overflow-y-auto space-y-2.5 text-xs">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`px-3.5 py-2 rounded-2xl max-w-[85%] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#006c28] text-white rounded-br-sm'
                        : 'bg-white border border-black/6 text-[#333333] rounded-bl-sm shadow-2xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.actionLabel && msg.actionTo && (
                    <button
                      type="button"
                      onClick={() => {
                        navigate(msg.actionTo!);
                        setChatOpen(false);
                      }}
                      className="mt-1.5 px-3 py-1 rounded-full bg-[#f1624b] text-white text-[11px] font-bold hover:bg-[#e53d34] transition-colors"
                    >
                      {msg.actionLabel}
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="px-3 py-2 bg-white border-t border-black/5 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleQuickReply('appointment')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f1f1f1] hover:bg-[#006c28] hover:text-white text-[11px] font-semibold transition-colors"
              >
                <CalendarCheck className="w-3 h-3" /> Appointment
              </button>
              {SHOW_DOCTOR_DIRECTORY && (
                <button
                  type="button"
                  onClick={() => handleQuickReply('doctor')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f1f1f1] hover:bg-[#006c28] hover:text-white text-[11px] font-semibold transition-colors"
                >
                  <UserSearch className="w-3 h-3" /> Find a Doctor
                </button>
              )}
              <button
                type="button"
                onClick={() => handleQuickReply('packages')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f1f1f1] hover:bg-[#006c28] hover:text-white text-[11px] font-semibold transition-colors"
              >
                <FlaskConical className="w-3 h-3" /> Packages
              </button>
              <button
                type="button"
                onClick={() => handleQuickReply('emergency')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f1624b]/12 text-[#e53d34] hover:bg-[#e53d34] hover:text-white text-[11px] font-semibold transition-colors"
              >
                <PhoneCall className="w-3 h-3" /> Emergency
              </button>
            </div>

            <form
              onSubmit={handleSendChat}
              className="p-2.5 bg-white border-t border-black/5 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 text-xs px-3 py-2 rounded-full bg-[#f8fafb] border border-black/8 focus:outline-none focus:border-[#006c28]"
              />
              <button
                type="submit"
                className="p-2 rounded-full bg-[#006c28] text-white hover:bg-[#004448] transition-colors"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2.5">
        <AnimatePresence>
          {showBackTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              onClick={scrollToTop}
              className="relative w-11 h-11 rounded-full bg-white text-[#e53d34] shadow-lg border border-black/6 hover:bg-[#e53d34] hover:text-white transition-colors flex items-center justify-center"
              aria-label="Back to top"
            >
              <svg className="absolute inset-0 w-11 h-11 -rotate-90" viewBox="0 0 44 44">
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.15"
                  strokeWidth="2.5"
                />
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  fill="none"
                  stroke="#006c28"
                  strokeWidth="2.5"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp className="w-4 h-4 relative z-10" />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setChatOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#006c28] text-white text-xs font-bold shadow-[0_8px_24px_rgba(0,108,40,0.35)] hover:bg-[#004448] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Simran Help Desk</span>
        </motion.button>
      </div>
    </div>
  );
};
