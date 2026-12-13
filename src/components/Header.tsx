import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  FlaskConical,
  Mail,
  Menu,
  Phone,
  Search,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { SimranLogo } from './SimranLogo';
import {
  ACTIVE_POSTER_DEPARTMENTS,
  UPCOMING_DEPARTMENTS,
} from '../data/specialties';
import { DOCTORS, SHOW_DOCTOR_DIRECTORY } from '../data/doctors';
import { HEALTH_PACKAGES } from '../data/packages';
import { SMOOTH_EASE } from './MotionPrimitives';

const ABOUT_LINKS = [
  { label: 'Hospital Overview', to: '/overview' },
  { label: "Chairman's Message", to: '/overview#chairman-message' },
  { label: 'Vision & Mission', to: '/overview#vision-mission' },
  { label: 'Hospital Facilities', to: '/overview#facilities' },
  { label: 'Insurance & Empanelment', to: '/overview#empanelment' },
  { label: 'Paramedics & Academics', to: '/paramedics' },
];

const UPDATES_LINKS = [
  { label: 'News & Announcements', to: '/news-and-media#news', external: false },
  { label: 'Health Camps & Events', to: '/news-and-media#events', external: false },
  { label: 'Doctor Health Blogs', to: '/news-and-media#blog', external: false },
  { label: 'Patient Speaks', to: '/news-and-media#testimonials', external: false },
  { label: 'Corporate Overview Film', to: '/news-and-media#corporate-video', external: false },
  { label: 'News & Media Window ↗', to: '/news-media-portal', external: true },
];

const CONTACT_LINKS = [
  { label: 'Contact & Campus Location', to: '/contact-us', external: false },
  { label: 'Ask an Expert', to: '/contact-us?tab=expert', external: false },
  { label: 'Patient Feedback', to: '/contact-us?tab=feedback', external: false },
  { label: 'Careers at Simran', to: '/careers', external: false },
  { label: 'Reception Login ↗', to: '/reception-login', external: true },
];

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOpenSearch = () => setSearchModalOpen(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchModalOpen(false);
        setOpenMenu(null);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('open-simran-search', handleOpenSearch);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-simran-search', handleOpenSearch);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchModalOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setSearchQuery('');
    }
  }, [searchModalOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const allSpecs = [...ACTIVE_POSTER_DEPARTMENTS, ...UPCOMING_DEPARTMENTS];

    if (!q) {
      return [
        ...ACTIVE_POSTER_DEPARTMENTS.slice(0, 4).map((s) => ({
          type: 'Department',
          title: s.title,
          subtitle: s.posterSubtitle || s.tagline,
          to: `/centres-of-excellence/${s.slug}`,
        })),
        ...(SHOW_DOCTOR_DIRECTORY
          ? DOCTORS.slice(0, 3).map((d) => ({
              type: 'Doctor',
              title: d.name,
              subtitle: `${d.specialty} • ${d.experience}`,
              to: `/find-a-doctor?q=${encodeURIComponent(d.name)}`,
            }))
          : []),
        ...HEALTH_PACKAGES.slice(0, 2).map((p) => ({
          type: 'Package',
          title: p.name,
          subtitle: `₹${p.price.toLocaleString('en-IN')} • ${p.testsCount} Tests`,
          to: '/health-lab-packages',
        })),
      ];
    }

    const matchedSpecs = allSpecs
      .filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          (s.posterSubtitle && s.posterSubtitle.toLowerCase().includes(q)) ||
          s.summary.toLowerCase().includes(q) ||
          s.procedures.some((p) => p.toLowerCase().includes(q))
      )
      .slice(0, 5)
      .map((s) => ({
        type: s.isActivePosterDept ? 'Department' : 'Soon',
        title: s.title,
        subtitle: s.posterSubtitle || s.tagline,
        to: `/centres-of-excellence/${s.slug}`,
      }));

    const matchedDoctors = SHOW_DOCTOR_DIRECTORY
      ? DOCTORS.filter(
          (d) =>
            d.name.toLowerCase().includes(q) ||
            d.specialty.toLowerCase().includes(q) ||
            d.expertise.some((e) => e.toLowerCase().includes(q))
        )
          .slice(0, 4)
          .map((d) => ({
            type: 'Doctor',
            title: d.name,
            subtitle: `${d.specialty} • ${d.opdTiming}`,
            to: `/find-a-doctor?q=${encodeURIComponent(d.name)}`,
          }))
      : [];

    const matchedPackages = HEALTH_PACKAGES.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tests.some((t) => t.toLowerCase().includes(q))
    )
      .slice(0, 3)
      .map((p) => ({
        type: 'Package',
        title: p.name,
        subtitle: `₹${p.price.toLocaleString('en-IN')} • ${p.testsCount} Tests`,
        to: '/health-lab-packages',
      }));

    return [...matchedDoctors, ...matchedSpecs, ...matchedPackages].slice(0, 9);
  }, [searchQuery]);

  const handleSearchNavigate = (to: string) => {
    setSearchModalOpen(false);
    navigate(to);
  };

  return (
    <>
      <header className="sticky top-0 z-40">
        {/* Ultra-Slim Micro-Bar (32px, collapses smoothly on scroll) */}
        <div
          className={`bg-[#f8fafb] border-b border-black/5 overflow-hidden transition-all duration-300 ${
            scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-9 opacity-100'
          }`}
        >
          <div className="max-w-[1240px] mx-auto px-4 h-8 flex items-center justify-between text-[11px] font-medium text-[#666666]">
            <div className="flex items-center gap-4">
              <a
                href="tel:+919065517126"
                className="inline-flex items-center gap-1.5 text-[#f1624b] font-bold hover:text-[#e53d34] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#e53d34] animate-pulse" />
                24x7 Emergency: +91 90655 17126
              </a>
              <a
                href="mailto:info@simranhospital.in"
                className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#006c28] transition-colors"
              >
                <Mail className="w-3 h-3 text-[#006c28]" />
                info@simranhospital.in
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/health-lab-packages" className="hidden md:inline hover:text-[#006c28] transition-colors">
                Health Packages
              </Link>
              <Link to="/careers" className="hover:text-[#006c28] transition-colors">
                Careers
              </Link>
            </div>
          </div>
        </div>

        {/* Sticky Glassmorphic Single-Tier Main Navbar */}
        <div
          className={`bg-white/90 backdrop-blur-md border-b border-black/5 transition-all duration-300 ${
            scrolled ? 'shadow-[0_4px_20px_rgba(0,0,0,0.06)]' : ''
          }`}
        >
          <div
            className={`max-w-[1240px] mx-auto px-4 flex items-center justify-between gap-4 transition-all duration-300 ${
              scrolled ? 'h-16' : 'h-[72px]'
            }`}
          >
            {/* Left: Logo */}
            <Link to="/" aria-label="Simran Hospital Home" className="shrink-0">
              <SimranLogo compact />
            </Link>

            {/* Center: 6 Clean Top-Level Nav Links */}
            <nav className="hidden lg:flex items-center gap-1 text-[13px] font-semibold text-[#004448]">
              {/* About */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('about')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  to="/overview"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#f1f1f1] hover:text-[#006c28] transition-colors"
                >
                  About <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </Link>
                <AnimatePresence>
                  {openMenu === 'about' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                      className="absolute left-0 top-full pt-2 w-60 z-50"
                    >
                      <div className="bg-white rounded-2xl shadow-xl border border-black/6 p-2">
                        {ABOUT_LINKS.map((item) => (
                          <Link
                            key={item.label}
                            to={item.to}
                            className="block px-3.5 py-2 rounded-xl text-xs font-semibold text-[#004448] hover:bg-[#006c28]/8 hover:text-[#006c28] transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Centres Mega-Menu */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('centres')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  to="/centres-of-excellence"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#f1f1f1] hover:text-[#006c28] transition-colors"
                >
                  Centres <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </Link>
                <AnimatePresence>
                  {openMenu === 'centres' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[620px] z-50"
                    >
                      <div className="bg-white rounded-2xl shadow-2xl border border-black/6 p-5 grid grid-cols-12 gap-4">
                        <div className="col-span-6">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#006c28] px-2 mb-2">
                            Active Departments (6)
                          </p>
                          <div className="space-y-1">
                            {ACTIVE_POSTER_DEPARTMENTS.map((c) => (
                              <Link
                                key={c.slug}
                                to={`/centres-of-excellence/${c.slug}`}
                                className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#004448] hover:bg-[#006c28]/8 hover:text-[#006c28] transition-colors"
                              >
                                <span>{c.title}</span>
                                <span className="text-[10px] text-[#868686] font-normal">
                                  {c.posterSubtitle}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                        <div className="col-span-6 border-l border-black/6 pl-4 flex flex-col justify-between">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#868686] px-2 mb-2">
                              Soon to be Updated
                            </p>
                            <div className="grid grid-cols-2 gap-1">
                              {UPCOMING_DEPARTMENTS.slice(0, 8).map((s) => (
                                <Link
                                  key={s.slug}
                                  to={`/centres-of-excellence/${s.slug}`}
                                  className="flex items-center justify-between gap-1 px-2 py-1.5 rounded-lg text-[11px] font-medium text-[#666666] hover:bg-[#f4faf5] hover:text-[#006c28] transition-colors"
                                >
                                  <span className="truncate">{s.shortTitle}</span>
                                  <span className="shrink-0 px-1.5 py-0.2 rounded bg-[#f1f1f1] text-[9px] font-bold text-[#666666]">
                                    Soon
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </div>
                          <Link
                            to="/centres-of-excellence"
                            className="mt-3 inline-flex items-center gap-1 px-2 text-xs font-bold text-[#006c28] hover:underline"
                          >
                            View All Departments <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Doctors (hidden while doctor directory is being updated) */}
              {SHOW_DOCTOR_DIRECTORY && (
                <Link
                  to="/find-a-doctor"
                  className="px-3 py-2 rounded-full hover:bg-[#f1f1f1] hover:text-[#006c28] transition-colors"
                >
                  Doctors
                </Link>
              )}

              {/* Packages */}
              <Link
                to="/health-lab-packages"
                className="px-3 py-2 rounded-full hover:bg-[#f1f1f1] hover:text-[#006c28] transition-colors"
              >
                Packages
              </Link>

              {/* News & Media (Dedicated Window) */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('updates')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  to="/news-and-media"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#f1f1f1] hover:text-[#006c28] transition-colors"
                >
                  News &amp; Media <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </Link>
                <AnimatePresence>
                  {openMenu === 'updates' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                      className="absolute left-0 top-full pt-2 w-56 z-50"
                    >
                      <div className="bg-white rounded-2xl shadow-xl border border-black/6 p-2">
                        {UPDATES_LINKS.map((item) => (
                          <Link
                            key={item.label}
                            to={item.to}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="block px-3.5 py-2 rounded-xl text-xs font-semibold text-[#004448] hover:bg-[#006c28]/8 hover:text-[#006c28] transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Contact */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('contact')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#f1f1f1] hover:text-[#006c28] transition-colors"
                >
                  Contact <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </Link>
                <AnimatePresence>
                  {openMenu === 'contact' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                      className="absolute right-0 top-full pt-2 w-56 z-50"
                    >
                      <div className="bg-white rounded-2xl shadow-xl border border-black/6 p-2">
                        {CONTACT_LINKS.map((item) => (
                          <Link
                            key={item.label}
                            to={item.to}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="block px-3.5 py-2 rounded-xl text-xs font-semibold text-[#004448] hover:bg-[#006c28]/8 hover:text-[#006c28] transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right: Search Icon Button, Ghost Link, Primary Pill CTA */}
            <div className="hidden lg:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                aria-label="Search doctors, specialties, or packages"
                title="Search (Ctrl+K)"
                className="w-9 h-9 rounded-full border border-black/10 text-[#004448] hover:border-[#006c28] hover:text-[#006c28] flex items-center justify-center transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>

              <Link
                to="/reception-login"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full border border-[#006c28]/30 text-xs font-bold text-[#006c28] hover:bg-[#006c28] hover:text-white transition-colors"
              >
                Reception Login ↗
              </Link>

              <Link
                to="/book-an-appointment"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs font-bold tracking-wide shadow-[0_6px_18px_rgba(0,108,40,0.28)] hover:shadow-[0_8px_22px_rgba(0,108,40,0.38)] transition-all"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                Book Appointment
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                aria-label="Open search"
                className="p-2 rounded-full border border-black/10 text-[#004448]"
              >
                <Search className="w-4 h-4" />
              </button>
              <Link
                to="/book-an-appointment"
                className="px-3.5 py-1.5 rounded-full bg-[#006c28] text-white text-xs font-bold"
              >
                Book
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="p-2 rounded-full border border-black/10 text-[#004448]"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Command-Palette Search Modal */}
      <AnimatePresence>
        {searchModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 p-4"
            onClick={() => setSearchModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-black/8 overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-black/6">
                <Search className="w-5 h-5 text-[#006c28] shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchResults.length > 0) {
                      handleSearchNavigate(searchResults[0].to);
                    }
                  }}
                  placeholder="Search departments, treatments, or lab packages..."
                  className="flex-1 text-sm text-[#004448] placeholder-[#868686] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchModalOpen(false)}
                  className="px-2 py-1 rounded-md bg-[#f1f1f1] text-[11px] font-bold text-[#666666] hover:text-[#004448]"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#868686]">
                  {searchQuery.trim()
                    ? `Matches (${searchResults.length})`
                    : 'Quick Suggestions'}
                </p>

                {searchResults.length > 0 ? (
                  <div className="space-y-1">
                    {searchResults.map((item, idx) => (
                      <button
                        key={`${item.to}-${idx}`}
                        type="button"
                        onClick={() => handleSearchNavigate(item.to)}
                        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#f1f1f1] flex items-center justify-between gap-3 transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#004448] group-hover:text-[#006c28] truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#666666] truncate">{item.subtitle}</p>
                        </div>
                        <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#006c28]/10 text-[#006c28] text-[10px] font-bold uppercase">
                          {item.type}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-xs text-[#666666]">
                    No direct match for &ldquo;{searchQuery}&rdquo;.{' '}
                    <button
                      type="button"
                      onClick={() => handleSearchNavigate('/centres-of-excellence')}
                      className="text-[#006c28] font-bold hover:underline"
                    >
                      Browse All Departments
                    </button>
                  </div>
                )}
              </div>

              <div className="px-4 py-2.5 bg-[#f8fafb] border-t border-black/5 flex items-center justify-between text-[11px] text-[#868686]">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#006c28]" />
                  Simran Quick Finder
                </span>
                <span>Press Enter to open top result</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden flex"
          >
            <div
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25, ease: SMOOTH_EASE }}
              className="relative w-80 max-w-[85vw] bg-white h-full overflow-y-auto shadow-2xl flex flex-col"
            >
              <div className="p-4 border-b border-black/6 flex items-center justify-between">
                <SimranLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-full bg-[#f1f1f1] text-[#004448]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3 grid grid-cols-2 gap-2 border-b border-black/6 bg-[#f8fafb]">
                {SHOW_DOCTOR_DIRECTORY ? (
                  <Link
                    to="/find-a-doctor"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white border border-black/8 text-[#004448] text-xs font-bold"
                  >
                    <Stethoscope className="w-3.5 h-3.5 text-[#006c28]" />
                    Find Doctor
                  </Link>
                ) : (
                  <Link
                    to="/centres-of-excellence"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white border border-black/8 text-[#004448] text-xs font-bold"
                  >
                    <Stethoscope className="w-3.5 h-3.5 text-[#006c28]" />
                    Departments
                  </Link>
                )}
                <Link
                  to="/health-lab-packages"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#006c28] text-white text-xs font-bold"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  Packages
                </Link>
              </div>

              <div className="flex-1 divide-y divide-black/5 text-sm font-semibold text-[#004448]">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3.5"
                >
                  Home
                </Link>

                {[
                  { key: 'about', label: 'About Simran', items: ABOUT_LINKS },
                  {
                    key: 'centres',
                    label: 'Departments',
                    items: [
                      ...ACTIVE_POSTER_DEPARTMENTS.map((c) => ({
                        label: c.title,
                        to: `/centres-of-excellence/${c.slug}`,
                      })),
                      { label: 'Upcoming Specialties (Soon)', to: '/centres-of-excellence' },
                    ],
                  },
                  { key: 'updates', label: 'News & Media', items: UPDATES_LINKS },
                  { key: 'contact', label: 'Contact & Care', items: CONTACT_LINKS },
                ].map((sec) => (
                  <div key={sec.key}>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion((prev) => (prev === sec.key ? null : sec.key))
                      }
                      className="w-full px-4 py-3.5 flex items-center justify-between"
                    >
                      <span>{sec.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileAccordion === sec.key ? 'rotate-180 text-[#006c28]' : ''
                        }`}
                      />
                    </button>
                    {mobileAccordion === sec.key && (
                      <div className="bg-[#f8fafb] px-5 py-1.5 space-y-1">
                        {sec.items.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-xs font-medium text-[#666666] hover:text-[#006c28]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-4 bg-[#f8fafb] border-t border-black/6 space-y-2">
                <a
                  href="tel:+919065517126"
                  className="flex items-center gap-2 text-xs font-bold text-[#f1624b]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  24x7 Helpline: +91 90655 17126
                </a>
                <Link
                  to="/book-an-appointment"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2.5 rounded-full bg-[#006c28] text-white text-center text-xs font-bold"
                >
                  Book Appointment
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
