import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquareHeart,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { SPECIALTIES } from '../data/specialties';
import { Reveal } from '../components/MotionPrimitives';

type ContactTab = 'general' | 'feedback' | 'expert';

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/simranhospital1970@gmail.com';
const FORMSUBMIT_ACTION = 'https://formsubmit.co/simranhospital1970@gmail.com';

const TAB_LABELS: Record<ContactTab, string> = {
  general: 'Contact Us',
  expert: 'Ask an Expert',
  feedback: 'Patient Feedback',
};

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as ContactTab) || 'general';

  const [activeTab, setActiveTab] = useState<ContactTab>(
    ['general', 'feedback', 'expert'].includes(initialTab) ? initialTab : 'general'
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState(SPECIALTIES[0].title);
  const [message, setMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedPhone, setSubmittedPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const t = searchParams.get('tab') as ContactTab;
    if (t && ['general', 'feedback', 'expert'].includes(t)) {
      setActiveTab(t);
      setSubmittedRef(null);
      setSubmitError(null);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const ticketId = `INQ-${Math.floor(10000 + Math.random() * 90000)}`;
    const inquiryLabel = TAB_LABELS[activeTab];
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const payload: Record<string, string> = {
      ticketId,
      inquiryType: inquiryLabel,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail || 'Not provided',
      department,
      message: trimmedMessage,
      _subject: `[Simran Hospital - ${inquiryLabel}] ${ticketId} from ${trimmedName}`,
      _template: 'table',
      _captcha: 'false',
    };

    if (trimmedEmail) {
      payload._replyto = trimmedEmail;
    }

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      const isSuccess =
        response.ok &&
        (data?.success === true || data?.success === 'true');

      if (!isSuccess) {
        const serverMsg =
          typeof data?.message === 'string' && data.message.trim().length > 0
            ? data.message
            : 'Unable to send your message right now. Please try again or call +91 90655 17126.';
        setSubmitError(serverMsg);
        return;
      }

      setSubmittedPhone(trimmedPhone);
      setSubmittedRef(ticketId);
      setMessage('');
    } catch {
      setSubmitError(
        'Network error while sending your message. Please check your internet connection or call +91 90655 17126.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-b from-[#f4faf5] to-[#f8fafb] border-b border-black/5 py-12">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#006c28] mb-2">
              24x7 Patient Support
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#004448]">
              Contact Simran Hospital
            </h1>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Reach our patient care desk for appointments, medical queries, feedback, or emergency assistance.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Reveal className="lg:col-span-7 bg-white rounded-3xl shadow-2xs border border-black/6 overflow-hidden">
          <div className="grid grid-cols-3 border-b border-black/6 bg-[#f8fafb]">
            {[
              { id: 'general' as const, label: 'Contact Us', icon: Mail },
              { id: 'expert' as const, label: 'Ask an Expert', icon: Stethoscope },
              { id: 'feedback' as const, label: 'Feedback', icon: MessageSquareHeart },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveTab(id);
                  setSubmittedRef(null);
                  setSubmitError(null);
                }}
                className={`py-4 px-2 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                  activeTab === id
                    ? 'border-[#006c28] text-[#006c28] bg-white'
                    : 'border-transparent text-[#666666] hover:text-[#004448]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {submittedRef ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#006c28] mx-auto" />
                <h2 className="text-xl font-bold text-[#004448]">
                  Thank You! Ticket {submittedRef} Received
                </h2>
                <p className="text-sm text-[#666666] max-w-md mx-auto">
                  Your{' '}
                  {activeTab === 'feedback'
                    ? 'feedback'
                    : activeTab === 'expert'
                    ? 'clinical query'
                    : 'inquiry'}{' '}
                  details have been sent to our hospital desk. Our Simran Hospital coordinator will
                  respond on <strong>{submittedPhone || phone}</strong> within 2 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setSubmitError(null);
                    setMessage('');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#006c28] text-white text-xs font-bold uppercase"
                >
                  Submit Another Message
                </button>
              </div>
            ) : (
              <form
                action={FORMSUBMIT_ACTION}
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <h2 className="text-lg font-bold text-[#004448]">
                  {activeTab === 'general' && 'Send Us a Message'}
                  {activeTab === 'expert' && 'Ask a Simran Specialist'}
                  {activeTab === 'feedback' && 'Share Your Hospital Experience'}
                </h2>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl border border-[#f1624b]/30 bg-[#f1624b]/8 px-4 py-3 text-xs text-[#9c2a18]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#f1624b]" />
                    <div className="space-y-1">
                      <p className="font-semibold">{submitError}</p>
                      {submitError.toLowerCase().includes('activat') && (
                        <p className="text-[11px] text-[#666666]">
                          Note: On first use, FormSubmit sends a one-time activation email to{' '}
                          <strong>simranhospital1970@gmail.com</strong>. Open that email and click{' '}
                          <em>Activate Form</em> to enable direct inbox delivery.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Department
                    </label>
                    <select
                      name="department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    >
                      {SPECIALTIES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#004448] mb-1">
                    {activeTab === 'feedback'
                      ? 'Your Feedback / Suggestions *'
                      : activeTab === 'expert'
                      ? 'Your Medical Question *'
                      : 'Message *'}
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#006c28] hover:bg-[#004448] disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>Submit {activeTab === 'feedback' ? 'Feedback' : 'Inquiry'}</>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1} id="location" className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-3xl p-6 shadow-2xs border border-black/6 space-y-4">
            <h3 className="text-lg font-bold text-[#004448]">Hospital Address &amp; Helplines</h3>
            <div className="space-y-3 text-sm text-[#555555]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#006c28] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#004448]">Simran Hospital Main Campus</strong>
                  <br />
                  Shokhara, Barauni, District Begusarai, N.H. - 28, Bihar – 851112
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-[#f1624b] shrink-0" />
                <span>
                  <strong>24x7 Helpline:</strong> +91 90655 17126
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-[#006c28] shrink-0" />
                <span>
                  <strong>Email:</strong> info@simranhospital.in • <strong>Website:</strong> simranhospital.in
                </span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-2xs border border-black/6">
            <img
              src="/images/hero-2.jpg"
              alt="Simran Hospital Campus Map View"
              className="h-44 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-xs font-bold uppercase text-[#006c28]">Visitor Directions</p>
              <p className="text-xs text-[#666666] mt-1 leading-relaxed">
                Directly accessible on N.H. - 28 at Shokhara, Barauni, Begusarai with 24x7 Emergency &amp; Trauma Bay access and patient parking.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};
