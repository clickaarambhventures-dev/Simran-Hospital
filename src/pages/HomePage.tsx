import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartPulse,
  MapPin,
  Play,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import {
  ACTIVE_POSTER_DEPARTMENTS,
  SpecialtyItem,
  UPCOMING_DEPARTMENTS,
} from '../data/specialties';
import { SHOW_DOCTOR_DIRECTORY } from '../data/doctors';
import { BlogPost, NewsItem } from '../data/news';
import { getBlogPosts, getNewsItems } from '../utils/newsStorage';
import { TESTIMONIALS } from '../data/testimonials';
import { SpecialtyIcon } from '../components/SpecialtyVisual';
import { AppointmentSection } from '../components/AppointmentSection';
import {
  AnimatedCounter,
  Reveal,
  SMOOTH_EASE,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: '/images/hero-1.jpg',
    badge: '80+ Bed Hospital • CGHS Rates',
    liveTitle: 'Treatment at CGHS Rates',
    liveSub: 'Affordable healthcare for everyone • N.H. 28',
  },
  {
    id: 'slide-2',
    image: '/images/hero-2.jpg',
    badge: 'Shokhara, Barauni • Begusarai',
    liveTitle: '24x7 Emergency & Trauma Care',
    liveSub: 'Accident, Injury & Critical Care (ICU)',
  },
  {
    id: 'slide-3',
    image: '/images/hero-3.jpg',
    badge: '6 Active Core Departments',
    liveTitle: '15+ Senior Specialists',
    liveSub: 'Gynaecology, General Medicine & Pediatrics',
  },
];

const HERO_METRICS = [
  { value: '80+', label: 'Inpatient Beds' },
  { value: '20+', label: 'ICU & Critical Beds' },
  { value: '15+', label: 'Senior Specialists' },
  { value: '24x7', label: 'Emergency & Trauma' },
];

type CentreFilter = 'Active Departments (6)' | 'Upcoming (Soon)';

const CENTRE_FILTERS: CentreFilter[] = ['Active Departments (6)', 'Upcoming (Soon)'];

export const HomePage: React.FC = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [centreFilter, setCentreFilter] = useState<CentreFilter>('Active Departments (6)');
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [newsItems, setNewsItems] = useState<NewsItem[]>(() => getNewsItems());
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => getBlogPosts());
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    const syncNews = () => {
      setNewsItems(getNewsItems());
      setBlogPosts(getBlogPosts());
    };
    window.addEventListener('simran-news-updated', syncNews);
    window.addEventListener('storage', syncNews);
    return () => {
      window.removeEventListener('simran-news-updated', syncNews);
      window.removeEventListener('storage', syncNews);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const filteredCentres = useMemo<SpecialtyItem[]>(() => {
    if (centreFilter === 'Upcoming (Soon)') return UPCOMING_DEPARTMENTS;
    return ACTIVE_POSTER_DEPARTMENTS;
  }, [centreFilter]);

  const visibleTestimonials = useMemo(() => {
    const start = (testimonialPage * 3) % TESTIMONIALS.length;
    return [0, 1, 2].map((i) => TESTIMONIALS[(start + i) % TESTIMONIALS.length]);
  }, [testimonialPage]);

  const activeSlide = HERO_SLIDES[heroIndex];
  const featuredBlog = blogPosts[0];

  const openQuickSearch = () => {
    window.dispatchEvent(new CustomEvent('open-simran-search'));
  };

  return (
    <div className="bg-white">
      {/* 1. Modern Split / Editorial Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f4faf5] to-white pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-black/5">
        {/* Subtle ambient #006c28 radial glow */}
        <div
          className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full opacity-25 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(0,108,40,0.28) 0%, rgba(255,255,255,0) 70%)',
          }}
        />

        <div className="relative max-w-[1240px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#006c28]/10 text-[#006c28] text-xs font-bold tracking-wide"
              >
                <ShieldCheck className="w-4 h-4" />
                Treatment at CGHS Rates • Affordable Care
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: SMOOTH_EASE }}
                className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#004448] leading-[1.12]"
              >
                Compassionate Care.{' '}
                <span className="text-[#006c28]">Clinical Precision.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: SMOOTH_EASE }}
                className="text-sm sm:text-base text-[#666666] leading-relaxed max-w-xl"
              >
                Simran Hospital brings together 15+ senior specialists, 80+ inpatient beds, and 24x7 emergency, trauma &amp; ICU care at CGHS rates — Care • Compassion • Commitment.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: SMOOTH_EASE }}
                className="flex flex-wrap items-center gap-3"
              >
                <Link
                  to="/book-an-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs sm:text-sm font-bold shadow-[0_8px_24px_rgba(0,108,40,0.3)] hover:shadow-[0_10px_28px_rgba(0,108,40,0.4)] transition-all"
                >
                  Book Appointment <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/centres-of-excellence"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/12 text-[#004448] hover:border-[#006c28] hover:text-[#006c28] text-xs sm:text-sm font-bold transition-colors bg-white"
                >
                  Explore Centres
                </Link>
              </motion.div>

              {/* Minimal Inline Quick-Finder Trigger */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: SMOOTH_EASE }}
              >
                <button
                  type="button"
                  onClick={openQuickSearch}
                  className="w-full sm:w-auto min-w-[300px] flex items-center justify-between gap-4 px-4 py-2.5 rounded-2xl bg-white border border-black/8 shadow-xs hover:border-[#006c28]/60 text-left transition-colors group"
                >
                  <span className="inline-flex items-center gap-2.5 text-xs text-[#868686] group-hover:text-[#004448]">
                    <Search className="w-4 h-4 text-[#006c28]" />
                    Find a department, treatment, or lab package...
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#f1f1f1] text-[10px] font-bold text-[#666666]">
                    Ctrl+K
                  </span>
                </button>
              </motion.div>
            </div>

            {/* Right Column: Clean Rounded-3xl Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: SMOOTH_EASE }}
              className="lg:col-span-6 relative"
            >
              <div className="relative h-[380px] sm:h-[440px] lg:h-[480px] rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,68,72,0.14)] border border-black/6 bg-[#f1f1f1]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide.id}
                    src={activeSlide.image}
                    alt={activeSlide.badge}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: SMOOTH_EASE }}
                    className="w-full h-full object-cover object-center"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                {/* Top-Left Minimal Badge */}
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-[#004448] shadow-sm">
                  {activeSlide.badge}
                </div>

                {/* Top-Right Prev/Next Slide Arrows */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    aria-label="Previous hero photo"
                    className="w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#004448] flex items-center justify-center shadow-sm transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next hero photo"
                    className="w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#004448] flex items-center justify-center shadow-sm transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Bottom-Left Floating Glass Highlight Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs rounded-2xl bg-white/90 backdrop-blur-md p-4 shadow-lg border border-white/60">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#006c28] text-white flex items-center justify-center shrink-0">
                      <HeartPulse className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#004448]">{activeSlide.liveTitle}</p>
                      <p className="text-[11px] text-[#666666]">{activeSlide.liveSub}</p>
                    </div>
                  </div>
                </div>

                {/* Subtle Bottom-Right Slide Controls */}
                <div className="flex absolute bottom-4 right-4 items-center gap-1.5 bg-black/35 backdrop-blur-md rounded-full p-1">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      aria-label={`View slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === heroIndex ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Hero Trust Bar */}
          <Reveal delay={0.15} className="mt-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-2xl bg-white border border-black/6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-5 sm:p-6">
              {HERO_METRICS.map((m, idx) => (
                <div
                  key={m.label}
                  className={`text-center sm:text-left ${
                    idx > 0 ? 'lg:border-l lg:border-black/6 lg:pl-6' : ''
                  }`}
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#006c28]">
                    <AnimatedCounter value={m.value} />
                  </p>
                  <p className="text-xs font-semibold text-[#666666] mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Centres of Excellence — Filterable Clean Grid */}
      <section className="py-20 lg:py-24 bg-[#f8fafb]">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#006c28]">
                Core Clinical Services
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#004448] mt-1">
                Hospital Departments
              </h2>
              <p className="text-sm text-[#666666] mt-2 max-w-xl">
                6 active clinical departments providing affordable treatment at CGHS rates; upcoming specialties will be updated soon.
              </p>
            </div>
            <Link
              to="/centres-of-excellence"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006c28] hover:underline shrink-0"
            >
              View All Departments <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          {/* Animated Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {CENTRE_FILTERS.map((filter) => {
              const active = centreFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setCentreFilter(filter)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    active ? 'text-white' : 'text-[#666666] hover:text-[#004448] bg-white border border-black/6'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="centreFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#006c28] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>

          {/* Clean Uniform Rounded-2xl Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredCentres.map((spec) => (
                <motion.div
                  key={spec.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                >
                  <Link
                    to={`/centres-of-excellence/${spec.slug}`}
                    className={`group h-full bg-white rounded-2xl border border-black/6 p-5 shadow-2xs transition-all duration-300 flex flex-col justify-between ${
                      spec.isActivePosterDept
                        ? 'hover:shadow-xl hover:-translate-y-1'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-[#006c28]/10 text-[#006c28] group-hover:bg-[#006c28] group-hover:text-white transition-colors flex items-center justify-center">
                          <SpecialtyIcon iconName={spec.iconName} className="w-5 h-5" />
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            spec.isActivePosterDept
                              ? 'bg-[#f4faf5] text-[#006c28] border border-[#006c28]/20'
                              : 'bg-[#f1f1f1] text-[#666666]'
                          }`}
                        >
                          {spec.isActivePosterDept ? 'Doctor: Soon' : 'Soon'}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#004448] group-hover:text-[#006c28] transition-colors">
                        {spec.title}
                      </h3>
                      {spec.posterSubtitle && (
                        <p className="text-[11px] font-semibold text-[#006c28] mt-0.5 mb-1.5">
                          ({spec.posterSubtitle})
                        </p>
                      )}
                      <p className="text-xs text-[#666666] leading-relaxed line-clamp-2 mt-1">
                        {spec.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-black/5 flex items-center justify-between text-xs font-bold text-[#006c28]">
                      <span>{spec.isActivePosterDept ? 'Explore Department' : 'Soon'}</span>
                      {spec.isActivePosterDept ? (
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-[#868686]" />
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. About Simran Hospital — Asymmetric Editorial Split */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Rounded-3xl Photo + Floating Accent Badge */}
          <Reveal className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-black/6">
              <img
                src="/images/hero-3.jpg"
                alt="Simran Hospital Clinical Entrance"
                className="w-full h-[360px] sm:h-[420px] object-cover object-center"
              />
            </div>
            <div className="sm:absolute sm:-bottom-5 sm:right-6 mt-4 sm:mt-0 bg-white rounded-2xl px-5 py-3.5 shadow-xl border border-black/6 inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#f1624b]/12 text-[#f1624b] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#004448]">
                  &ldquo;Care • Compassion • Commitment&rdquo;
                </p>
                <p className="text-[11px] text-[#868686]">Ethical Tertiary Care</p>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Copy & Highlights */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#006c28]">
              About Simran Hospital
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#004448] leading-tight">
              Built Around Trust, Safety &amp; Clinical Warmth
            </h2>
            <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
              Simran Hospital unites 15+ experienced senior specialists, 80+ inpatient beds, and 24x7 emergency &amp; intensive care teams at N.H. 28, Barauni — delivering treatment at CGHS rates for everyone.
            </p>

            <div className="space-y-3 pt-2">
              {[
                {
                  title: 'Treatment at CGHS Rates',
                  desc: 'Affordable, transparent healthcare pricing designed for every family.',
                },
                {
                  title: '6 Core Clinical Departments',
                  desc: 'Gynaecology, General Medicine, Pediatrics, Emergency, Trauma & Critical Care (ICU).',
                },
                {
                  title: '24x7 Emergency, Trauma & ICU Readiness',
                  desc: 'Located directly on N.H. 28, Shokhara, Barauni, Begusarai for rapid access.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#006c28] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#004448]">{item.title}</p>
                    <p className="text-xs text-[#666666]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                to="/overview"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#004448] hover:bg-[#006c28] text-white text-xs font-bold uppercase tracking-wide transition-colors"
              >
                Know More <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/health-lab-packages"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/12 text-[#004448] hover:border-[#006c28] hover:text-[#006c28] text-xs font-bold uppercase tracking-wide transition-colors"
              >
                Preventive Packages
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Specialists & Department Consultation Cards */}
      <section className="py-20 lg:py-24 bg-[#f8fafb] border-t border-black/5">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#006c28]">
                Medical Leadership
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#004448] mt-1">
                Specialist Doctors by Department
              </h2>
              <p className="text-xs sm:text-sm text-[#666666] mt-1.5">
                General OPD consultation is live now; individual department doctor profiles will be updated soon.
              </p>
            </div>
            {SHOW_DOCTOR_DIRECTORY && (
              <Link
                to="/find-a-doctor"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006c28] hover:underline"
              >
                View All Doctors <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1 Active OPD Doctor Card */}
            <StaggerItem>
              <div className="h-full bg-white rounded-2xl border-2 border-[#006c28]/30 p-5 shadow-2xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-14 h-14 rounded-2xl doctor-green-bg text-white flex items-center justify-center shrink-0 shadow-sm">
                      <UserRound className="w-7 h-7" />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#006c28]/12 text-[#006c28] text-[10px] font-bold">
                        Available Today
                      </span>
                      <h3 className="text-sm font-bold text-[#004448] mt-1 leading-snug">
                        Senior OPD &amp; Emergency Team
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs font-bold text-[#006c28] mb-1">
                    General Consultation • All 6 Departments
                  </p>
                  <p className="text-xs text-[#666666] mb-3">
                    15+ Senior Specialists • Treatment at CGHS Rates
                  </p>
                  <p className="text-[11px] text-[#868686] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#f1624b] shrink-0" />
                    <span>OPD &amp; 24x7 Emergency</span>
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-black/5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#666666]">Active Now</span>
                  <Link
                    to="/book-an-appointment"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#006c28] hover:underline"
                  >
                    Book OPD <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </StaggerItem>

            {/* 6 Poster Departments — Doctor Name Hidden, "Soon" Button Shown */}
            {ACTIVE_POSTER_DEPARTMENTS.map((dept) => (
              <StaggerItem key={dept.id}>
                <div className="h-full bg-white rounded-2xl border border-black/6 p-5 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-[#f4faf5] border border-[#006c28]/15 text-[#006c28] flex items-center justify-center shrink-0">
                        <SpecialtyIcon iconName={dept.iconName} className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-[#f1f1f1] text-[#666666] text-[10px] font-bold uppercase">
                          Soon
                        </span>
                        <h3 className="text-sm font-bold text-[#004448] truncate mt-1">
                          {dept.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-[#006c28] mb-1">
                      {dept.posterSubtitle}
                    </p>
                    <p className="text-xs text-[#666666] mb-3">
                      Specialist doctor profile updating soon
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#868686]">Doctor Name</span>
                    <button
                      type="button"
                      disabled
                      className="px-3.5 py-1 rounded-full bg-[#f1f1f1] text-[#004448] text-[11px] font-bold cursor-default"
                    >
                      Soon
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Live OPD Appointment Section */}
      <AppointmentSection />

      {/* 5. Stories, News & Patient Speaks — Unified Minimal Editorial Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 space-y-20">
          {/* Patient Speaks Row */}
          <div>
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#006c28]">
                  Patient Speaks
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#004448] mt-1">
                  Stories of Recovery &amp; Trust
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTestimonialPage((p) => (p + 1) % 2)}
                  aria-label="Previous testimonials"
                  className="w-9 h-9 rounded-full border border-black/10 hover:border-[#006c28] hover:text-[#006c28] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setTestimonialPage((p) => (p + 1) % 2)}
                  aria-label="Next testimonials"
                  className="w-9 h-9 rounded-full border border-black/10 hover:border-[#006c28] hover:text-[#006c28] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <Link
                  to="/news-and-media#testimonials"
                  className="ml-2 text-xs font-bold text-[#006c28] hover:underline"
                >
                  View All
                </Link>
              </div>
            </Reveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialPage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {visibleTestimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-2xl bg-[#f8fafb] border border-black/6 border-t-2 border-t-[#006c28] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <Quote className="w-5 h-5 text-[#006c28]" />
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#666666] border border-black/6">
                          {t.procedure}
                        </span>
                      </div>
                      <p className="text-sm text-[#555555] leading-relaxed mb-6">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-black/5">
                      <p className="text-sm font-bold text-[#004448]">{t.patientName}</p>
                      <p className="text-xs text-[#006c28] font-semibold mt-0.5">
                        {t.department}
                      </p>
                      <p className="text-[11px] text-[#868686]">Treated by {t.doctorName}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Latest News, Blog & Campus Tour (3-Column Minimal Editorial Grid) */}
          <div>
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#006c28]">
                  Latest at Simran
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#004448] mt-1">
                  News, Medical Insights &amp; Campus Tour
                </h2>
              </div>
              <Link
                to="/news-and-media"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006c28] hover:underline"
              >
                All News &amp; Media <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Clinical News */}
              {newsItems.slice(0, 1).map((item) => (
                <StaggerItem key={item.id}>
                  <div className="h-full rounded-2xl bg-[#f1f1f1]/60 border border-black/6 overflow-hidden group flex flex-col justify-between">
                    <div>
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src="/images/cardiac-icu.jpg"
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#f1624b] text-white text-[10px] font-bold">
                          {item.date}
                        </span>
                      </div>
                      <div className="p-6">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#006c28]">
                          {item.category}
                        </span>
                        <h3 className="text-base font-bold text-[#004448] mt-1 mb-2 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#666666] leading-relaxed line-clamp-3">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => setSelectedNews(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006c28] hover:underline"
                      >
                        Read Announcement <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </StaggerItem>
              ))}

              {/* Card 2: Featured Doctor Blog */}
              <StaggerItem>
                <div className="h-full rounded-2xl bg-[#f1f1f1]/60 border border-black/6 overflow-hidden group flex flex-col justify-between">
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src="/images/imaging-mri.jpg"
                        alt={featuredBlog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#f1624b] text-white text-[10px] font-bold">
                        {featuredBlog.date}
                      </span>
                    </div>
                    <div className="p-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#006c28] inline-flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        {featuredBlog.category} • {featuredBlog.readTime}
                      </span>
                      <h3 className="text-base font-bold text-[#004448] mt-1 mb-2 leading-snug">
                        {featuredBlog.title}
                      </h3>
                      <p className="text-xs text-[#666666] leading-relaxed line-clamp-3">
                        {featuredBlog.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => setSelectedBlog(featuredBlog)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006c28] hover:underline"
                    >
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </StaggerItem>

              {/* Card 3: Campus Tour & Community Camp */}
              <StaggerItem>
                <div className="h-full rounded-2xl bg-[#f1f1f1]/60 border border-black/6 overflow-hidden group flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => setVideoModalOpen(true)}
                      className="relative h-48 w-full overflow-hidden text-left block"
                    >
                      <img
                        src="/images/hero-2.jpg"
                        alt="Simran Hospital Campus Overview"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-[#e53d34] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-white ml-0.5" />
                        </div>
                      </div>
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#f1624b] text-white text-[10px] font-bold">
                        Corporate Tour
                      </span>
                    </button>
                    <div className="p-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#006c28]">
                        Virtual Walkthrough
                      </span>
                      <h3 className="text-base font-bold text-[#004448] mt-1 mb-2 leading-snug">
                        Simran Hospital || Corporate Overview &amp; Outreach
                      </h3>
                      <p className="text-xs text-[#666666] leading-relaxed">
                        Tour our 80+ bed clinical campus, community health screening camps, and 24x7 critical care infrastructure.
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => setVideoModalOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006c28] hover:underline"
                    >
                      Watch Overview <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* News Reader Modal */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedNews(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden"
            >
              <div className="bg-[#006c28] text-white px-5 py-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">
                  {selectedNews.category} • {selectedNews.date}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  className="p-1 rounded-full hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold text-[#004448]">{selectedNews.title}</h3>
                <p className="text-xs font-semibold text-[#006c28] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {selectedNews.location}
                </p>
                <p className="text-sm text-[#555555] leading-relaxed">{selectedNews.fullContent}</p>
                <div className="pt-3 flex justify-end gap-2">
                  <Link
                    to="/book-an-appointment"
                    onClick={() => setSelectedNews(null)}
                    className="px-4 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold"
                  >
                    Book Consultation
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedNews(null)}
                    className="px-4 py-2 rounded-full bg-[#f1f1f1] text-[#004448] text-xs font-bold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Blog Reader Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedBlog(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden"
            >
              <div className="bg-[#006c28] text-white px-5 py-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">
                  {selectedBlog.category} • {selectedBlog.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedBlog(null)}
                  className="p-1 rounded-full hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold text-[#004448]">{selectedBlog.title}</h3>
                <p className="text-xs text-[#868686]">
                  {selectedBlog.author} • {selectedBlog.date}
                </p>
                <p className="text-sm text-[#555555] leading-relaxed">{selectedBlog.content}</p>
                <div className="pt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedBlog(null)}
                    className="px-5 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Corporate Video Modal */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setVideoModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden"
            >
              <div className="bg-[#004448] text-white px-5 py-3.5 flex items-center justify-between">
                <span className="text-sm font-bold">Simran Hospital || Corporate Overview</span>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  className="p-1 rounded-full hover:bg-white/15"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-[#004448] text-white p-6 sm:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
                  <img
                    src="/images/hero-1.jpg"
                    alt="Simran Hospital Campus"
                    className="rounded-2xl h-48 w-full object-cover border border-white/15"
                  />
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#006c28] text-[10px] font-bold uppercase">
                      <Award className="w-3 h-3" /> Virtual Campus Tour
                    </span>
                    <h4 className="text-lg font-bold">Care • Compassion • Commitment</h4>
                    <p className="text-xs text-white/85 leading-relaxed">
                      Explore Simran Hospital’s 80+ bed clinical campus at Shokhara, Barauni featuring 20+ ICU beds, 24x7 Emergency &amp; Trauma, and treatment at CGHS rates.
                    </p>
                    <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                      <div className="bg-white/10 rounded-xl p-2">
                        <Building2 className="w-4 h-4 mx-auto text-[#40a404] mb-1" />
                        <p className="text-xs font-bold">80+ Beds</p>
                      </div>
                      <div className="bg-white/10 rounded-xl p-2">
                        <Users className="w-4 h-4 mx-auto text-[#40a404] mb-1" />
                        <p className="text-xs font-bold">15+ Docs</p>
                      </div>
                      <div className="bg-white/10 rounded-xl p-2">
                        <ShieldCheck className="w-4 h-4 mx-auto text-[#40a404] mb-1" />
                        <p className="text-xs font-bold">24x7 Care</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex justify-end">
                  <Link
                    to="/overview"
                    onClick={() => setVideoModalOpen(false)}
                    className="px-5 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold"
                  >
                    Explore Full Overview
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
