import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  X,
  Youtube,
} from 'lucide-react';
import { SimranLogo } from './SimranLogo';
import { SMOOTH_EASE } from './MotionPrimitives';
import { ACTIVE_POSTER_DEPARTMENTS } from '../data/specialties';
import { SHOW_DOCTOR_DIRECTORY } from '../data/doctors';

export const Footer: React.FC = () => {
  const [pricingModal, setPricingModal] = useState<'implant' | 'stent' | null>(null);
  const [legalModal, setLegalModal] = useState<'privacy' | 'biomedical' | 'sitemap' | null>(null);

  return (
    <footer className="bg-white border-t border-black/6">
      {/* Slim Signature Cyan Contact Strip */}
      <div className="footer-green-strip text-white py-4">
        <div className="max-w-[1240px] mx-auto px-4 flex flex-wrap items-center justify-center gap-5 md:gap-10 text-xs sm:text-sm font-semibold">
          <a
            href="tel:+919065517126"
            className="inline-flex items-center gap-2 hover:underline underline-offset-4"
          >
            <Phone className="w-4 h-4 opacity-90" />
            <span>24x7 Helpline: +91 90655 17126</span>
          </a>
          <span className="hidden md:inline text-white/40">|</span>
          <a
            href="mailto:info@simranhospital.in"
            className="inline-flex items-center gap-2 hover:underline underline-offset-4"
          >
            <Mail className="w-4 h-4 opacity-90" />
            <span>info@simranhospital.in</span>
          </a>
          <span className="hidden md:inline text-white/40">|</span>
          <Link
            to="/contact-us#location"
            className="inline-flex items-center gap-2 hover:underline underline-offset-4"
          >
            <MapPin className="w-4 h-4 opacity-90" />
            <span>Hospital Location</span>
          </Link>
        </div>
      </div>

      {/* 4-Column White Directory */}
      <div className="max-w-[1240px] mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1: Simran Hospital */}
        <div>
          <div className="mb-4">
            <SimranLogo compact />
          </div>
          <p className="text-xs text-[#666666] leading-relaxed mb-5">
            80+ bed multi-specialty hospital offering treatment at CGHS rates — affordable healthcare for everyone.
          </p>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setPricingModal('implant')}
              className="px-4 py-2 rounded-full border border-[#006c28]/50 text-[#006c28] text-[11px] font-bold uppercase tracking-wide hover:bg-[#006c28] hover:text-white transition-colors"
            >
              Our Implant Pricing
            </button>
            <button
              type="button"
              onClick={() => setPricingModal('stent')}
              className="px-4 py-2 rounded-full border border-[#f1624b]/50 text-[#f1624b] text-[11px] font-bold uppercase tracking-wide hover:bg-[#f1624b] hover:text-white transition-colors"
            >
              Cardiac Stent Pricing
            </button>
          </div>

          <div className="mt-6 flex items-center gap-2">
            {[
              { icon: Facebook, label: 'Facebook' },
              { icon: Instagram, label: 'Instagram' },
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Youtube, label: 'YouTube' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#stay-connected"
                onClick={(e) => e.preventDefault()}
                aria-label={`Simran Hospital on ${label}`}
                className="w-8 h-8 rounded-full bg-[#f1f1f1] text-[#004448] hover:bg-[#006c28] hover:text-white flex items-center justify-center transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2: Active Departments */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#004448] mb-4">
            Departments
          </h3>
          <ul className="space-y-2.5 text-sm text-[#666666]">
            {ACTIVE_POSTER_DEPARTMENTS.map((dept) => (
              <li key={dept.slug}>
                <Link
                  to={`/centres-of-excellence/${dept.slug}`}
                  className="hover:text-[#006c28] hover:underline underline-offset-4 transition-colors"
                >
                  {dept.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/centres-of-excellence"
                className="text-xs font-bold text-[#006c28] hover:underline underline-offset-4"
              >
                Other Specialties (Soon)
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Patient Care */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#004448] mb-4">
            Patient Care
          </h3>
          <ul className="space-y-2.5 text-sm text-[#666666]">
            <li>
              <Link to="/book-an-appointment" className="hover:text-[#006c28] hover:underline underline-offset-4">
                Book an Appointment
              </Link>
            </li>
            {SHOW_DOCTOR_DIRECTORY && (
              <li>
                <Link to="/find-a-doctor" className="hover:text-[#006c28] hover:underline underline-offset-4">
                  Find a Specialist Doctor
                </Link>
              </li>
            )}
            <li>
              <Link to="/health-lab-packages" className="hover:text-[#006c28] hover:underline underline-offset-4">
                Health &amp; Lab Packages
              </Link>
            </li>
            <li>
              <Link to="/overview" className="hover:text-[#006c28] hover:underline underline-offset-4">
                About Simran Hospital
              </Link>
            </li>
            <li>
              <Link to="/news-and-media" className="hover:text-[#006c28] hover:underline underline-offset-4">
                News, Blogs &amp; Testimonials
              </Link>
            </li>
            <li>
              <Link to="/paramedics" className="hover:text-[#006c28] hover:underline underline-offset-4">
                Paramedics &amp; Academics
              </Link>
            </li>
            <li>
              <Link to="/careers" className="hover:text-[#006c28] hover:underline underline-offset-4">
                Careers
              </Link>
            </li>
            <li>
              <Link
                to="/reception-login"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#006c28] hover:underline underline-offset-4"
              >
                Reception Login ↗
              </Link>
            </li>
            <li>
              <Link
                to="/news-media-portal"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#006c28] hover:underline underline-offset-4"
              >
                News &amp; Media Window ↗
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact & Accreditation */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#004448] mb-4">
            Contact &amp; Accreditation
          </h3>
          <div className="space-y-3 text-sm text-[#666666]">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#006c28] shrink-0 mt-1" />
              <span>
                <strong className="text-[#004448]">Simran Hospital</strong>
                <br />
                Shokhara, Barauni, District Begusarai,
                <br />
                N.H. - 28, Bihar – 851112
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#f1624b] shrink-0" />
              <a href="tel:+919065517126" className="hover:text-[#006c28] font-semibold">
                +91 90655 17126
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#006c28] shrink-0" />
              <a href="mailto:info@simranhospital.in" className="hover:text-[#006c28]">
                info@simranhospital.in
              </a>
            </p>
          </div>

          <div className="mt-5 p-4 rounded-2xl bg-[#f1f1f1]/70 border border-black/6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#006c28] text-white flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#004448] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#006c28]" />
                Quality &amp; Safety
              </p>
              <p className="text-[11px] text-[#666666]">
                NABH-Aligned Clinical &amp; Infection Control
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#004448] text-white/80 py-4 text-xs">
        <div className="max-w-[1240px] mx-auto px-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span>2026 &copy; Simran Hospital</span>
          <span className="text-white/30">|</span>
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="hover:text-[#40a404] transition-colors"
          >
            Privacy Policy
          </button>
          <span className="text-white/30">|</span>
          <button
            type="button"
            onClick={() => setLegalModal('biomedical')}
            className="hover:text-[#40a404] transition-colors"
          >
            Bio Medical Waste Management
          </button>
          <span className="text-white/30">|</span>
          <button
            type="button"
            onClick={() => setLegalModal('sitemap')}
            className="hover:text-[#40a404] transition-colors"
          >
            Sitemap
          </button>
        </div>
      </div>

      {/* Pricing Modal */}
      <AnimatePresence>
        {pricingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setPricingModal(null)}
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
                <h4 className="font-bold text-sm sm:text-base">
                  {pricingModal === 'implant'
                    ? 'Orthopaedic Implant Pricing'
                    : 'Cardiac Stent Ceiling Pricing'}
                </h4>
                <button
                  type="button"
                  onClick={() => setPricingModal(null)}
                  className="p-1 rounded-full hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 text-sm text-[#333333] space-y-4">
                <p className="text-xs text-[#666666]">
                  Standardized, transparent ceiling rates published in compliance with regulatory pricing guidelines.
                </p>
                {pricingModal === 'implant' ? (
                  <table className="w-full text-xs border border-black/8 rounded-xl overflow-hidden">
                    <thead className="bg-[#f1f1f1] text-[#004448]">
                      <tr>
                        <th className="p-3 text-left">Implant Category</th>
                        <th className="p-3 text-right">Indicative Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-black/6">
                        <td className="p-3">Cobalt-Chromium Primary Knee Implant</td>
                        <td className="p-3 text-right font-bold">₹54,720</td>
                      </tr>
                      <tr className="border-t border-black/6">
                        <td className="p-3">Titanium Alloy Knee System</td>
                        <td className="p-3 text-right font-bold">₹68,500</td>
                      </tr>
                      <tr className="border-t border-black/6">
                        <td className="p-3">Uncemented Modular Hip Prosthesis</td>
                        <td className="p-3 text-right font-bold">₹74,200</td>
                      </tr>
                    </tbody>
                  </table>
                ) : (
                  <table className="w-full text-xs border border-black/8 rounded-xl overflow-hidden">
                    <thead className="bg-[#f1f1f1] text-[#004448]">
                      <tr>
                        <th className="p-3 text-left">Coronary Stent Type</th>
                        <th className="p-3 text-right">Ceiling Rate (Incl. GST)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-black/6">
                        <td className="p-3">Bare Metal Stent (BMS)</td>
                        <td className="p-3 text-right font-bold">₹10,620</td>
                      </tr>
                      <tr className="border-t border-black/6">
                        <td className="p-3">Drug-Eluting Stent (DES)</td>
                        <td className="p-3 text-right font-bold">₹38,200</td>
                      </tr>
                      <tr className="border-t border-black/6">
                        <td className="p-3">Bioresorbable Vascular Scaffold (BVS)</td>
                        <td className="p-3 text-right font-bold">₹38,200</td>
                      </tr>
                    </tbody>
                  </table>
                )}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setPricingModal(null)}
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

      {/* Legal Modal */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setLegalModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden"
            >
              <div className="bg-[#004448] text-white px-5 py-4 flex items-center justify-between">
                <h4 className="font-bold text-sm sm:text-base">
                  {legalModal === 'privacy' && 'Privacy Policy — Simran Hospital'}
                  {legalModal === 'biomedical' && 'Bio Medical Waste Management'}
                  {legalModal === 'sitemap' && 'Simran Hospital Sitemap'}
                </h4>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="p-1 rounded-full hover:bg-white/15"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 text-sm text-[#555555]">
                {legalModal === 'privacy' && (
                  <p className="leading-relaxed">
                    Simran Hospital protects patient medical records and contact details under strict healthcare confidentiality protocols. Online appointment and inquiry details are used strictly for clinical coordination.
                  </p>
                )}
                {legalModal === 'biomedical' && (
                  <p className="leading-relaxed">
                    Simran Hospital follows Bio-Medical Waste Management Rules with colour-coded segregation at source, daily authorized CBWTF collection, and audited environmental compliance.
                  </p>
                )}
                {legalModal === 'sitemap' && (
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold">
                    {[
                      { label: 'Home', to: '/' },
                      { label: 'About Us', to: '/overview' },
                      { label: 'Departments & Centres', to: '/centres-of-excellence' },
                      ...(SHOW_DOCTOR_DIRECTORY
                        ? [{ label: 'Find a Doctor', to: '/find-a-doctor' }]
                        : []),
                      { label: 'Book Appointment', to: '/book-an-appointment' },
                      { label: 'Health/Lab Packages', to: '/health-lab-packages' },
                      { label: 'News & Media', to: '/news-and-media' },
                      { label: 'Paramedics', to: '/paramedics' },
                      { label: 'Careers', to: '/careers' },
                      { label: 'Contact Us', to: '/contact-us' },
                    ].map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        onClick={() => setLegalModal(null)}
                        className="text-[#006c28] hover:underline"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
