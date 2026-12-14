import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, FlaskConical, ShieldCheck, X } from 'lucide-react';
import { HEALTH_PACKAGES, HealthPackage } from '../data/packages';
import { Reveal, SMOOTH_EASE, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

export const HealthPackagesPage: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<HealthPackage | null>(null);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(() => {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    return t.toISOString().split('T')[0];
  });
  const [collectionType, setCollectionType] = useState<'Hospital Visit' | 'Home Sample Collection'>(
    'Hospital Visit'
  );
  const [bookedRef, setBookedRef] = useState<string | null>(null);

  const handleBookPackage = (e: React.FormEvent) => {
    e.preventDefault();
    setBookedRef(`LAB-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const closeModal = () => {
    setSelectedPackage(null);
    setBookedRef(null);
    setPatientName('');
    setPhone('');
  };

  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-b from-[#f4faf5] to-[#f8fafb] border-b border-black/5 py-12">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#006c28] mb-2">
              Simran Diagnostics &amp; Preventive Medicine
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#004448]">
              Health &amp; Lab Packages
            </h1>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Curated preventive health checkups designed by Simran Hospital specialists with same-day digital reports and complimentary doctor review.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 mt-8">
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {HEALTH_PACKAGES.map((pkg) => (
            <StaggerItem key={pkg.id}>
              <div className="h-full bg-white rounded-3xl shadow-2xs hover:shadow-xl transition-all duration-300 border border-black/6 overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="bg-gradient-to-r from-[#004448] to-[#006c28] text-white p-6 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold uppercase">
                          {pkg.testsCount} Tests
                        </span>
                        {pkg.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#f1624b] text-[11px] font-bold uppercase">
                            {pkg.badge}
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl font-bold">{pkg.name}</h2>
                      <p className="text-xs text-white/90 mt-1">{pkg.subtitle}</p>
                    </div>

                    <span className="shrink-0 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-[11px] font-bold uppercase">
                      CGHS Rates
                    </span>
                  </div>

                    <div className="p-6">
                      <div className="flex flex-wrap gap-4 text-xs text-[#555555] pb-4 mb-4 border-b border-black/5">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#006c28]" />
                          {pkg.turnaround}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <FlaskConical className="w-4 h-4 text-[#f1624b]" />
                          {pkg.fastingRequired ? '10-12 Hr Fasting Required' : 'No Fasting Required'}
                        </span>
                      </div>

                      <p className="text-xs font-bold uppercase tracking-wider text-[#004448] mb-3">
                        Key Investigations Included
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#555555]">
                        {pkg.tests.map((test) => (
                          <li key={test} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#006c28] shrink-0 mt-0.5" />
                            <span>{test}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-[11px] text-[#868686]">
                        <strong>Recommended for:</strong> {pkg.recommendedFor}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1 text-xs text-[#666666]">
                      <ShieldCheck className="w-4 h-4 text-[#006c28]" />
                      Doctor Review Included
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPackage(pkg)}
                      className="px-6 py-2.5 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs font-bold uppercase tracking-wide transition-colors"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      {/* Book Now Modal */}
      <AnimatePresence>
        {selectedPackage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
            >
              <div className="bg-[#006c28] text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase text-white/85">Package Booking</p>
                  <h3 className="text-base font-bold">{selectedPackage.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="p-1.5 rounded-full hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {bookedRef ? (
                <div className="p-6 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#006c28] mx-auto" />
                  <h4 className="text-lg font-bold text-[#004448]">
                    Booking Confirmed ({bookedRef})
                  </h4>
                  <p className="text-xs text-[#666666] leading-relaxed">
                    Your <strong>{selectedPackage.name}</strong> (CGHS Rates) is scheduled for{' '}
                    <strong>{preferredDate}</strong> ({collectionType}). Our phlebotomy team will call{' '}
                    <strong>{phone}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-2 px-6 py-2.5 rounded-full bg-[#006c28] text-white text-xs font-bold uppercase"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookPackage} className="p-6 space-y-4">
                  <div className="bg-[#f8fafb] border border-black/5 rounded-2xl p-3.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#004448]">Billing Standard</span>
                    <span className="text-xs font-extrabold text-[#006c28] uppercase">
                      CGHS Rates
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Patient Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full name"
                      className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#004448] mb-1">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#004448] mb-1">
                        Collection Mode
                      </label>
                      <select
                        value={collectionType}
                        onChange={(e) =>
                          setCollectionType(
                            e.target.value as 'Hospital Visit' | 'Home Sample Collection'
                          )
                        }
                        className="w-full border border-black/10 rounded-xl px-2.5 py-2 text-xs bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                      >
                        <option>Hospital Visit</option>
                        <option>Home Sample Collection</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs font-bold uppercase tracking-wide transition-colors"
                  >
                    Confirm Package Booking
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
