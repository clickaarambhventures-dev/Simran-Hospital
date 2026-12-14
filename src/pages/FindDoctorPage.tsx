import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  CalendarCheck,
  Clock,
  Languages,
  Search,
  Stethoscope,
  UserRound,
  Video,
  X,
} from 'lucide-react';
import { DOCTORS, Doctor, SlotPeriod } from '../data/doctors';
import {
  DemoAppointment,
  addDays,
  formatDateKey,
  getAppointments,
  getDoctorDaySchedule,
  getNextAvailableSlot,
} from '../utils/appointmentStorage';
import { Reveal, SMOOTH_EASE, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

type AvailabilityFilter = 'all' | 'today' | 'tomorrow' | 'custom';

export const FindDoctorPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialSpecialty = searchParams.get('specialty') || 'All';

  const todayStr = formatDateKey(new Date());
  const tomorrowStr = addDays(todayStr, 1);

  const [query, setQuery] = useState(initialQuery);
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty);
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>('all');
  const [customDate, setCustomDate] = useState(todayStr);
  const [shiftFilter, setShiftFilter] = useState<'Any Time' | SlotPeriod>('Any Time');
  const [profileDoctor, setProfileDoctor] = useState<Doctor | null>(null);
  const [appointments, setAppointments] = useState<DemoAppointment[]>(() => getAppointments());

  useEffect(() => {
    const sync = () => setAppointments(getAppointments());
    window.addEventListener('simran-appointments-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('simran-appointments-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const targetDateStr = useMemo(() => {
    if (availabilityFilter === 'today') return todayStr;
    if (availabilityFilter === 'tomorrow') return tomorrowStr;
    if (availabilityFilter === 'custom') return customDate >= todayStr ? customDate : todayStr;
    return todayStr;
  }, [availabilityFilter, todayStr, tomorrowStr, customDate]);

  const specialtyOptions = useMemo(() => {
    const unique = Array.from(new Set(DOCTORS.map((d) => d.specialty)));
    return ['All', ...unique];
  }, []);

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCTORS.map((doc) => {
      const sched = getDoctorDaySchedule(doc, targetDateStr, appointments);
      const shiftMatchingOpenSlots = sched.slots.filter(
        (s) =>
          s.status === 'available' &&
          (shiftFilter === 'Any Time' || s.period === shiftFilter)
      );
      const nextAvail = getNextAvailableSlot(doc, todayStr, 21, appointments);

      return {
        doc,
        sched,
        shiftOpenCount: shiftMatchingOpenSlots.length,
        nextAvail,
      };
    }).filter(({ doc, sched, shiftOpenCount }) => {
      const matchesSpec =
        selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.designation.toLowerCase().includes(q) ||
        doc.expertise.some((e) => e.toLowerCase().includes(q));

      if (!matchesSpec || !matchesQuery) return false;

      if (availabilityFilter !== 'all') {
        if (!sched.isWorkingDay || shiftOpenCount === 0) return false;
      } else if (shiftFilter !== 'Any Time') {
        const hasShift = doc.timeSlots.some((s) => s.period === shiftFilter);
        if (!hasShift) return false;
      }

      return true;
    });
  }, [
    query,
    selectedSpecialty,
    availabilityFilter,
    shiftFilter,
    targetDateStr,
    todayStr,
    appointments,
  ]);

  const resetFilters = () => {
    setQuery('');
    setSelectedSpecialty('All');
    setAvailabilityFilter('all');
    setShiftFilter('Any Time');
    setCustomDate(todayStr);
  };

  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-b from-[#f4faf5] to-[#f8fafb] border-b border-black/5 py-12">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#006c28] mb-2">
              Simran Hospital Medical Directory
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#004448]">Find a Doctor</h1>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Filter specialists by department, live OPD availability date, and shift timing to schedule your consultation directly.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 -mt-5">
        <Reveal delay={0.08}>
          <div className="bg-white rounded-3xl shadow-sm p-5 border border-black/6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-4">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-1.5">
                  Specialty / Centre
                </label>
                <select
                  value={selectedSpecialty}
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm text-[#333333] bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                >
                  {specialtyOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-1.5">
                  Search Name or Procedure
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#868686] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Dr. Sharma, Angioplasty, Spine..."
                    className="w-full border border-black/10 rounded-xl pl-10 pr-3 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                  />
                </div>
              </div>

              <div className="md:col-span-3">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-1.5">
                  Shift / Time
                </label>
                <select
                  aria-label="Shift or time filter"
                  value={shiftFilter}
                  onChange={(e) =>
                    setShiftFilter(e.target.value as 'Any Time' | SlotPeriod)
                  }
                  className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm text-[#333333] bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                >
                  <option value="Any Time">Any Time</option>
                  <option value="Morning">Morning</option>
                  <option value="Afternoon">Afternoon</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-black/5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#868686] mr-1">
                  Availability:
                </span>
                {[
                  { id: 'all' as const, label: 'All Doctors' },
                  { id: 'today' as const, label: 'Available Today' },
                  { id: 'tomorrow' as const, label: 'Available Tomorrow' },
                  { id: 'custom' as const, label: 'Custom Date' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAvailabilityFilter(opt.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      availabilityFilter === opt.id
                        ? 'bg-[#006c28] text-white'
                        : 'bg-[#f8fafb] border border-black/8 text-[#666666] hover:border-[#006c28]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}

                {availabilityFilter === 'custom' && (
                  <input
                    type="date"
                    min={todayStr}
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    className="border border-black/10 rounded-full px-3 py-1 text-xs bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                  />
                )}
              </div>

              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-1.5 rounded-full bg-[#f1f1f1] hover:bg-[#e5e5e5] text-xs font-bold text-[#004448] transition-colors"
              >
                Reset All
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 mt-8">
        <p className="text-xs font-bold text-[#868686] uppercase tracking-wider mb-5">
          Showing {filteredDoctors.length} Specialist{filteredDoctors.length === 1 ? '' : 's'}
        </p>

        {filteredDoctors.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-black/6">
            <p className="text-base font-bold text-[#004448] mb-2">
              No matching specialists available for these filters
            </p>
            <p className="text-sm text-[#666666] mb-5">
              Try changing the availability date, shift filter, or resetting to view all doctors.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-full bg-[#006c28] text-white text-xs font-bold uppercase"
            >
              Show All Doctors
            </button>
          </div>
        ) : (
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map(({ doc, sched, shiftOpenCount, nextAvail }) => {
              const showLiveTodayBadge =
                sched.isWorkingDay &&
                shiftOpenCount > 0 &&
                (availabilityFilter !== 'all' || targetDateStr === todayStr);

              const scheduleTargetDate =
                sched.isWorkingDay && shiftOpenCount > 0
                  ? targetDateStr
                  : nextAvail?.dateStr || todayStr;

              return (
                <StaggerItem key={doc.id}>
                  <div className="h-full bg-white rounded-2xl overflow-hidden shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-black/6 flex flex-col justify-between">
                    <div>
                      <div className="doctor-green-bg relative h-40 px-5 pt-5 flex items-end justify-between overflow-hidden">
                        <div className="text-white pb-4 z-10 max-w-[62%]">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-black/20 text-[10px] font-bold uppercase tracking-wider mb-2">
                            {doc.experience}
                          </span>
                          <h2 className="text-lg font-bold leading-snug">{doc.name}</h2>
                          <p className="text-xs text-white/95 font-medium mt-0.5 line-clamp-2">
                            {doc.qualification}
                          </p>
                        </div>

                        <div className="w-24 h-32 rounded-t-2xl bg-white/25 backdrop-blur-xs border-t border-x border-white/40 flex flex-col items-center justify-center text-white shrink-0">
                          <UserRound className="w-10 h-10 mb-1" />
                          <span className="text-xs font-extrabold tracking-widest">
                            {doc.initials}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          {showLiveTodayBadge ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#006c28]/10 text-[#006c28] text-[11px] font-bold">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#006c28]" />
                              {availabilityFilter === 'tomorrow'
                                ? `Available Tomorrow • ${shiftOpenCount} left`
                                : availabilityFilter === 'custom'
                                ? `Available • ${shiftOpenCount} slots left`
                                : `Available Today • ${shiftOpenCount} slots left`}
                            </span>
                          ) : nextAvail ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f1f1f1] text-[#555555] text-[11px] font-semibold">
                              Next Available: {nextAvail.label}
                            </span>
                          ) : null}
                        </div>

                        <p className="text-xs font-bold text-[#006c28] uppercase tracking-wide pt-0.5">
                          {doc.specialty}
                        </p>
                        <p className="text-sm font-semibold text-[#004448]">{doc.designation}</p>
                        <p className="text-xs text-[#666666] flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#f1624b] shrink-0" />
                          <span>{doc.opdTiming}</span>
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {doc.consultationModes.map((m) => (
                            <span
                              key={m}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#f8fafb] border border-black/6 text-[10px] font-bold text-[#004448]"
                            >
                              {m === 'Video Consult' && (
                                <Video className="w-3 h-3 text-[#006c28]" />
                              )}
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2 grid grid-cols-12 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setProfileDoctor(doc)}
                        className="col-span-5 py-2.5 px-3 rounded-full border border-black/10 text-[#004448] text-xs font-bold hover:border-[#006c28] hover:text-[#006c28] transition-colors"
                      >
                        Profile
                      </button>
                      <Link
                        to={`/book-an-appointment?doctor=${encodeURIComponent(doc.name)}&specialty=${encodeURIComponent(doc.specialty)}&date=${scheduleTargetDate}`}
                        className="col-span-7 py-2.5 px-3 rounded-full bg-[#006c28] text-white text-xs font-bold text-center hover:bg-[#004448] transition-colors"
                      >
                        Schedule Appointment
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        )}
      </div>

      <AnimatePresence>
        {profileDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setProfileDoctor(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden"
            >
              <div className="doctor-green-bg text-white p-6 flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-black/20 px-3 py-0.5 rounded-full">
                    {profileDoctor.specialty}
                  </span>
                  <h3 className="text-xl font-bold mt-2">{profileDoctor.name}</h3>
                  <p className="text-xs text-white/95 font-semibold">
                    {profileDoctor.designation}
                  </p>
                  <p className="text-xs text-white/90 mt-0.5">{profileDoctor.qualification}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setProfileDoctor(null)}
                  aria-label="Close profile"
                  className="p-1.5 rounded-full bg-black/20 hover:bg-black/35"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-sm text-[#555555]">
                <p className="leading-relaxed">{profileDoctor.bio}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#f8fafb] p-4 rounded-2xl border border-black/5 text-xs">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#006c28]" />
                    <span>
                      <strong>Experience:</strong> {profileDoctor.experience}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Languages className="w-4 h-4 text-[#006c28]" />
                    <span>
                      <strong>Languages:</strong> {profileDoctor.languages.join(', ')}
                    </span>
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#f1624b]" />
                    <span>
                      <strong>OPD Schedule:</strong> {profileDoctor.opdTiming}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#004448] mb-2 flex items-center gap-1.5">
                    <Stethoscope className="w-4 h-4 text-[#006c28]" />
                    Areas of Clinical Expertise
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {profileDoctor.expertise.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-full bg-[#006c28]/10 text-[#006c28] text-xs font-semibold"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-black/5 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setProfileDoctor(null)}
                    className="px-5 py-2 rounded-full bg-[#f1f1f1] text-[#004448] text-xs font-bold"
                  >
                    Close
                  </button>
                  <Link
                    to={`/book-an-appointment?doctor=${encodeURIComponent(profileDoctor.name)}&specialty=${encodeURIComponent(profileDoctor.specialty)}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    Schedule Appointment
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
