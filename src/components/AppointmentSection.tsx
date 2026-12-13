import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import {
  ConsultationMode,
  DOCTORS,
  Doctor,
  SHOW_DOCTOR_DIRECTORY,
  SlotPeriod,
} from '../data/doctors';
import { ACTIVE_POSTER_DEPARTMENTS } from '../data/specialties';
import {
  DemoAppointment,
  addDays,
  formatDateKey,
  formatFriendlyDate,
  getAppointments,
  getDoctorDaySchedule,
  parseDateKey,
  saveAppointment,
} from '../utils/appointmentStorage';
import { SpecialtyIcon } from './SpecialtyVisual';
import { Reveal, SMOOTH_EASE } from './MotionPrimitives';

const PERIOD_FILTERS: ('All' | SlotPeriod)[] = ['All', 'Morning', 'Afternoon', 'Evening'];

interface QuickBookTarget {
  doctor: Doctor;
  departmentTitle: string;
  dateStr: string;
  timeSlot: string;
  period: SlotPeriod;
}

export const AppointmentSection: React.FC = () => {
  const todayStr = formatDateKey(new Date());
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [selectedDepartment, setSelectedDepartment] = useState<string>(
    ACTIVE_POSTER_DEPARTMENTS[0].title
  );
  const [availableOnly, setAvailableOnly] = useState(true);
  const [periodFilter, setPeriodFilter] = useState<'All' | SlotPeriod>('All');
  const [appointments, setAppointments] = useState<DemoAppointment[]>(() => getAppointments());

  const [quickBook, setQuickBook] = useState<QuickBookTarget | null>(null);
  const [mode, setMode] = useState<ConsultationMode>('In-Person OPD');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmedAppt, setConfirmedAppt] = useState<DemoAppointment | null>(null);

  useEffect(() => {
    const sync = () => setAppointments(getAppointments());
    window.addEventListener('simran-appointments-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('simran-appointments-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  // Use the single active duty OPD doctor schedule for live slot booking
  const activeOpdDoctor = DOCTORS[8]; // 7-day / Mon-Sat full-shift schedule

  const sevenDayStrip = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const dateStr = addDays(todayStr, i);
      const d = parseDateKey(dateStr);
      const dayLabel =
        i === 0 ? 'Today' : i === 1 ? 'Tmrw' : d.toLocaleDateString('en-IN', { weekday: 'short' });
      const dateNum = d.getDate();
      const monthShort = d.toLocaleDateString('en-IN', { month: 'short' });
      const sched = getDoctorDaySchedule(activeOpdDoctor, dateStr, appointments);
      const openSlotsCount = sched.slots.filter(
        (s) =>
          s.status === 'available' &&
          (periodFilter === 'All' || s.period === periodFilter)
      ).length;

      return { dateStr, dayLabel, dateNum, monthShort, openSlotsCount };
    });
  }, [todayStr, activeOpdDoctor, periodFilter, appointments]);

  const activeDaySchedule = useMemo(() => {
    const sched = getDoctorDaySchedule(activeOpdDoctor, selectedDate, appointments);
    const filteredSlots = sched.slots.filter(
      (s) => periodFilter === 'All' || s.period === periodFilter
    );
    const openCount = filteredSlots.filter((s) => s.status === 'available').length;
    return { isWorkingDay: sched.isWorkingDay, filteredSlots, openCount };
  }, [activeOpdDoctor, selectedDate, appointments, periodFilter]);

  const visibleDepartments = useMemo(() => {
    if (selectedDepartment === 'All') return ACTIVE_POSTER_DEPARTMENTS;
    return ACTIVE_POSTER_DEPARTMENTS.filter((d) => d.title === selectedDepartment);
  }, [selectedDepartment]);

  const openQuickBookModal = (target: QuickBookTarget) => {
    setQuickBook(target);
    setMode('In-Person OPD');
    setConfirmedAppt(null);
  };

  const handleQuickBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickBook) return;
    const saved = saveAppointment({
      doctorId: quickBook.doctor.id,
      doctorName: `Senior OPD Specialist (${quickBook.departmentTitle})`,
      specialty: quickBook.departmentTitle,
      date: quickBook.dateStr,
      timeSlot: quickBook.timeSlot,
      period: quickBook.period,
      mode,
      fee: quickBook.doctor.consultationFee,
      patientName,
      phone,
    });
    setConfirmedAppt(saved);
    setPatientName('');
    setPhone('');
  };

  const activeDeptForBooking =
    selectedDepartment === 'All' ? ACTIVE_POSTER_DEPARTMENTS[0].title : selectedDepartment;

  return (
    <section id="appointment-section" className="py-20 lg:py-24 bg-white border-t border-black/5">
      <div className="max-w-[1240px] mx-auto px-4">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#006c28]">
              Live OPD Scheduling
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#004448] mt-1">
              Book an Appointment
            </h2>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Select a department, date, and preferred time slot to book your consultation at CGHS rates. Individual doctor profiles are updating soon.
            </p>
          </div>
          <Link
            to="/book-an-appointment"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006c28] hover:underline shrink-0"
          >
            Open Full Month Calendar <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Panel: Controls */}
          <div className="lg:col-span-4 bg-[#f8fafb] rounded-3xl border border-black/6 p-5 sm:p-6 space-y-6">
            {/* Department Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-2">
                Select Department (6 Active)
              </label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-sm text-[#004448] focus:outline-none focus:border-[#006c28]"
              >
                <option value="All">All 6 Poster Departments</option>
                {ACTIVE_POSTER_DEPARTMENTS.map((dept) => (
                  <option key={dept.id} value={dept.title}>
                    {dept.title} ({dept.posterSubtitle})
                  </option>
                ))}
              </select>
            </div>

            {/* 7-Day Horizontal Date Strip */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-2">
                Select Date (Next 7 Days)
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-4 gap-2">
                {sevenDayStrip.map((d) => {
                  const active = d.dateStr === selectedDate;
                  return (
                    <button
                      key={d.dateStr}
                      type="button"
                      onClick={() => setSelectedDate(d.dateStr)}
                      className={`rounded-2xl p-2.5 text-center border transition-all ${
                        active
                          ? 'bg-[#006c28] text-white border-[#006c28] shadow-sm'
                          : 'bg-white text-[#004448] border-black/8 hover:border-[#006c28]'
                      }`}
                    >
                      <p
                        className={`text-[10px] font-bold uppercase ${
                          active ? 'text-white/90' : 'text-[#868686]'
                        }`}
                      >
                        {d.dayLabel}
                      </p>
                      <p className="text-base font-extrabold leading-tight my-0.5">
                        {d.dateNum}
                      </p>
                      <p
                        className={`text-[10px] font-semibold ${
                          active
                            ? 'text-white/90'
                            : d.openSlotsCount > 0
                            ? 'text-[#006c28]'
                            : 'text-[#cccccc]'
                        }`}
                      >
                        {d.openSlotsCount} open
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time of Day Pills */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-2">
                Time of Day
              </label>
              <div className="flex flex-wrap gap-2">
                {PERIOD_FILTERS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriodFilter(p)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      periodFilter === p
                        ? 'bg-[#004448] text-white'
                        : 'bg-white border border-black/8 text-[#666666] hover:border-[#006c28]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Available Only Toggle */}
            <div className="pt-2 border-t border-black/6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#004448]">Active OPD Only</p>
                <p className="text-[11px] text-[#868686]">
                  Show open slots on {formatFriendlyDate(selectedDate)}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={availableOnly}
                onClick={() => setAvailableOnly((v) => !v)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  availableOnly ? 'bg-[#006c28]' : 'bg-[#cccccc]'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    availableOnly ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right Panel: 1 Active OPD Card + 6 Department "Soon" Cards */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#666666]">
                {formatFriendlyDate(selectedDate)} • {activeDeptForBooking} OPD
              </p>
              {SHOW_DOCTOR_DIRECTORY && (
                <Link
                  to="/find-a-doctor"
                  className="text-xs font-bold text-[#006c28] hover:underline"
                >
                  Full Doctor Directory &rarr;
                </Link>
              )}
            </div>

            {/* 1 Active OPD Consultation Booking Card */}
            <div className="bg-white rounded-2xl border-2 border-[#006c28]/25 p-5 shadow-2xs">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-black/5">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl doctor-green-bg text-white flex items-center justify-center shrink-0">
                    <UserRound className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#004448]">
                        Senior OPD Consultation — {activeDeptForBooking}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-[#006c28]/12 text-[#006c28] text-[10px] font-bold">
                        CGHS Rates
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#006c28] mt-0.5">
                      15+ Senior Specialists Team • Active OPD Booking
                    </p>
                  </div>
                </div>

                <div>
                  {activeDaySchedule.isWorkingDay && activeDaySchedule.openCount > 0 ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#006c28]/10 text-[#006c28] text-[11px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#006c28]" />
                      {activeDaySchedule.openCount} slot
                      {activeDaySchedule.openCount === 1 ? '' : 's'} open
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#f1f1f1] text-[#555555] text-[11px] font-semibold">
                      Emergency OPD Open 24x7
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-3.5">
                {activeDaySchedule.isWorkingDay && activeDaySchedule.filteredSlots.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {activeDaySchedule.filteredSlots.map((slot) => {
                      const isAvail = slot.status === 'available';
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!isAvail}
                          title={isAvail ? `Quick-book ${slot.time}` : 'Already booked'}
                          onClick={() =>
                            openQuickBookModal({
                              doctor: activeOpdDoctor,
                              departmentTitle: activeDeptForBooking,
                              dateStr: selectedDate,
                              timeSlot: slot.time,
                              period: slot.period,
                            })
                          }
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                            isAvail
                              ? 'bg-white border border-[#006c28]/40 text-[#006c28] hover:bg-[#006c28] hover:text-white'
                              : 'bg-[#f1f1f1] border border-transparent text-[#aaaaaa] line-through cursor-not-allowed'
                          }`}
                        >
                          {slot.time}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-[#f8fafb] rounded-xl px-3.5 py-2.5">
                    <span className="text-xs font-semibold text-[#666666] inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#006c28]" />
                      Regular OPD slots closed on Sunday — Emergency &amp; Trauma open 24x7.
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDate(addDays(selectedDate, 1));
                        setPeriodFilter('All');
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#006c28] hover:underline"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Jump to Next OPD Day
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Department Doctor Roster Status ("Soon" button for every department, doctor names hidden) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {visibleDepartments.map((dept) => (
                <div
                  key={dept.id}
                  className="bg-white rounded-2xl border border-black/8 p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#f4faf5] text-[#006c28] flex items-center justify-center shrink-0">
                      <SpecialtyIcon iconName={dept.iconName} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-[#004448] truncate">{dept.title}</h4>
                      <p className="text-[11px] text-[#666666] truncate">
                        {dept.posterSubtitle} • Doctor Name
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled
                    className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#f1f1f1] text-[#004448] text-xs font-bold cursor-default"
                  >
                    Soon
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick-Book Modal */}
      <AnimatePresence>
        {quickBook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setQuickBook(null)}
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
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/85">
                    Instant Slot Reservation
                  </p>
                  <h3 className="text-base font-bold">{quickBook.departmentTitle} OPD</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickBook(null)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-full hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {confirmedAppt ? (
                <div className="p-6 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#006c28] mx-auto" />
                  <h4 className="text-lg font-bold text-[#004448]">
                    Confirmed • {confirmedAppt.referenceId}
                  </h4>
                  <p className="text-xs text-[#666666] leading-relaxed">
                    Booked <strong>{confirmedAppt.timeSlot}</strong> on{' '}
                    <strong>{formatFriendlyDate(confirmedAppt.date)}</strong> ({confirmedAppt.mode})
                    for <strong>{confirmedAppt.specialty}</strong>.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-2">
                    <Link
                      to="/book-an-appointment"
                      onClick={() => setQuickBook(null)}
                      className="px-4 py-2 rounded-full border border-[#006c28] text-[#006c28] text-xs font-bold"
                    >
                      View in My Bookings
                    </Link>
                    <button
                      type="button"
                      onClick={() => setQuickBook(null)}
                      className="px-5 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickBookSubmit} className="p-6 space-y-4">
                  <div className="bg-[#f8fafb] border border-black/6 rounded-2xl p-3.5 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-[#004448]">
                        {formatFriendlyDate(quickBook.dateStr)} • {quickBook.timeSlot}
                      </p>
                      <p className="text-[#666666]">{quickBook.departmentTitle}</p>
                    </div>
                    <span className="font-extrabold text-[#006c28] text-xs bg-[#f4faf5] px-2.5 py-1 rounded-full">
                      CGHS Rates
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1.5">
                      Consultation Mode
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['In-Person OPD', 'Video Consult'] as ConsultationMode[]).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMode(m)}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                            mode === m
                              ? 'bg-[#006c28]/10 border-[#006c28] text-[#006c28]'
                              : 'bg-white border-black/10 text-[#666666]'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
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
                      placeholder="+91 90XXX XXXXX"
                      className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Link
                      to={`/book-an-appointment?specialty=${encodeURIComponent(quickBook.departmentTitle)}&date=${quickBook.dateStr}&slot=${encodeURIComponent(quickBook.timeSlot)}`}
                      className="text-xs font-bold text-[#666666] hover:text-[#006c28] inline-flex items-center gap-1"
                    >
                      <UserRound className="w-3.5 h-3.5" />
                      Full Scheduler
                    </Link>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs font-bold uppercase"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      Confirm Slot
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
