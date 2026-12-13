import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  PhoneCall,
  RefreshCw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { ConsultationMode, DOCTORS, SlotPeriod } from '../data/doctors';
import { ACTIVE_POSTER_DEPARTMENTS, UPCOMING_DEPARTMENTS } from '../data/specialties';
import {
  DemoAppointment,
  cancelAppointment,
  formatDateKey,
  formatFriendlyDate,
  getAppointments,
  getDoctorDaySchedule,
  getNextAvailableSlot,
  saveAppointment,
} from '../utils/appointmentStorage';
import { AppointmentCalendar } from '../components/AppointmentCalendar';
import { SpecialtyIcon } from '../components/SpecialtyVisual';
import { Reveal, SMOOTH_EASE } from '../components/MotionPrimitives';

export const BookAppointmentPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const paramSpecialty = searchParams.get('specialty') || '';
  const paramDate = searchParams.get('date') || '';
  const paramSlot = searchParams.get('slot') || '';

  const todayStr = formatDateKey(new Date());

  // 1 Active OPD schedule engine representing Simran Hospital's senior duty team
  const activeOpdDoctor = DOCTORS[8];

  const [activeTab, setActiveTab] = useState<'schedule' | 'bookings'>('schedule');
  const [selectedDepartment, setSelectedDepartment] = useState<string>(
    ACTIVE_POSTER_DEPARTMENTS.some((d) => d.title === paramSpecialty)
      ? paramSpecialty
      : ACTIVE_POSTER_DEPARTMENTS[0].title
  );
  const [selectedDate, setSelectedDate] = useState<string>(
    paramDate && paramDate >= todayStr ? paramDate : todayStr
  );
  const [selectedSlot, setSelectedSlot] = useState<string>(paramSlot);
  const [selectedMode, setSelectedMode] = useState<ConsultationMode>('In-Person OPD');

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [appointments, setAppointments] = useState<DemoAppointment[]>(() => getAppointments());
  const [confirmation, setConfirmation] = useState<DemoAppointment | null>(null);
  const [reschedulingTarget, setReschedulingTarget] = useState<DemoAppointment | null>(null);

  useEffect(() => {
    const sync = () => setAppointments(getAppointments());
    window.addEventListener('simran-appointments-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('simran-appointments-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const currentSchedule = useMemo(
    () => getDoctorDaySchedule(activeOpdDoctor, selectedDate, appointments),
    [activeOpdDoctor, selectedDate, appointments]
  );

  const nextAvailableForSelected = useMemo(
    () => getNextAvailableSlot(activeOpdDoctor, todayStr, 21, appointments),
    [activeOpdDoctor, todayStr, appointments]
  );

  useEffect(() => {
    if (!currentSchedule.isWorkingDay) {
      setSelectedSlot('');
      return;
    }
    const stillValid = currentSchedule.slots.some(
      (s) => s.time === selectedSlot && s.status === 'available'
    );
    if (!stillValid) {
      const firstOpen = currentSchedule.slots.find((s) => s.status === 'available');
      setSelectedSlot(firstOpen ? firstOpen.time : '');
    }
  }, [currentSchedule, selectedSlot]);

  const groupedSlots = useMemo(() => {
    const groups: Record<SlotPeriod, typeof currentSchedule.slots> = {
      Morning: [],
      Afternoon: [],
      Evening: [],
    };
    for (const s of currentSchedule.slots) {
      groups[s.period].push(s);
    }
    return groups;
  }, [currentSchedule]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    const slotObj = currentSchedule.slots.find((s) => s.time === selectedSlot);
    if (!slotObj || slotObj.status !== 'available') return;

    if (reschedulingTarget) {
      cancelAppointment(reschedulingTarget.id);
      setReschedulingTarget(null);
    }

    const saved = saveAppointment({
      doctorId: activeOpdDoctor.id,
      doctorName: `Senior OPD Specialist (${selectedDepartment})`,
      specialty: selectedDepartment,
      date: selectedDate,
      timeSlot: selectedSlot,
      period: slotObj.period,
      mode: selectedMode,
      fee: activeOpdDoctor.consultationFee,
      patientName,
      phone,
      email: email || undefined,
      notes: notes || undefined,
    });

    setConfirmation(saved);
  };

  const handleReschedule = (appt: DemoAppointment) => {
    if (ACTIVE_POSTER_DEPARTMENTS.some((d) => d.title === appt.specialty)) {
      setSelectedDepartment(appt.specialty);
    }
    setPatientName(appt.patientName);
    setPhone(appt.phone);
    setEmail(appt.email || '');
    setNotes(appt.notes || '');
    setSelectedMode(appt.mode);
    setReschedulingTarget(appt);
    setConfirmation(null);
    setActiveTab('schedule');
  };

  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-b from-[#f4faf5] to-[#f8fafb] border-b border-black/5 py-10 sm:py-12">
        <div className="max-w-[1240px] mx-auto px-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#006c28] mb-2">
              Interactive OPD Scheduler • CGHS Rates
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#004448]">
              Book an Appointment
            </h1>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Choose from our 6 active departments, pick a date and open time slot, and reserve your consultation instantly. Individual doctor profiles are updating soon.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <div className="inline-flex bg-white p-1.5 rounded-full border border-black/8 shadow-2xs">
              <button
                type="button"
                onClick={() => setActiveTab('schedule')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  activeTab === 'schedule'
                    ? 'bg-[#006c28] text-white shadow-xs'
                    : 'text-[#666666] hover:text-[#004448]'
                }`}
              >
                Schedule Appointment
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('bookings')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors inline-flex items-center gap-1.5 ${
                  activeTab === 'bookings'
                    ? 'bg-[#006c28] text-white shadow-xs'
                    : 'text-[#666666] hover:text-[#004448]'
                }`}
              >
                <span>My Scheduled</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    activeTab === 'bookings'
                      ? 'bg-white text-[#006c28]'
                      : 'bg-[#f1f1f1] text-[#004448]'
                  }`}
                >
                  {appointments.length}
                </span>
              </button>
            </div>

            <Link
              to="/reception-login"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full border border-[#006c28]/35 bg-white text-[#006c28] hover:bg-[#006c28] hover:text-white text-xs font-bold transition-colors"
            >
              Reception Login ↗
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 mt-8">
        <AnimatePresence mode="wait">
          {activeTab === 'bookings' ? (
            <motion.div
              key="bookings-tab"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#004448]">
                    My Scheduled Appointments ({appointments.length})
                  </h2>
                  <p className="text-xs text-[#666666]">
                    Stored locally in your browser. Cancelling or rescheduling frees the slot immediately on the calendar.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('schedule')}
                  className="px-5 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold"
                >
                  + Book New Slot
                </button>
              </div>

              {appointments.length === 0 ? (
                <div className="bg-white rounded-3xl border border-black/6 p-12 text-center space-y-3">
                  <CalendarClock className="w-10 h-10 text-[#006c28] mx-auto" />
                  <p className="text-base font-bold text-[#004448]">No appointments booked yet</p>
                  <p className="text-xs text-[#666666]">
                    Switch to the calendar scheduler to select a department and time slot.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('schedule')}
                    className="px-6 py-2.5 rounded-full bg-[#006c28] text-white text-xs font-bold uppercase"
                  >
                    Open Calendar Scheduler
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="bg-white rounded-2xl border border-black/8 p-5 shadow-2xs flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#006c28]/12 text-[#006c28] text-[11px] font-bold">
                            {appt.referenceId}
                          </span>
                          <span className="text-xs font-bold text-[#004448]">
                            CGHS Rates • {appt.mode}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-[#004448]">{appt.specialty}</h3>
                        <p className="text-xs font-semibold text-[#006c28]">{appt.doctorName}</p>
                        <div className="bg-[#f8fafb] rounded-xl p-3 border border-black/5 text-xs space-y-1">
                          <p>
                            <strong>When:</strong> {formatFriendlyDate(appt.date)} ({appt.date}) at{' '}
                            <strong>{appt.timeSlot}</strong>
                          </p>
                          <p>
                            <strong>Patient:</strong> {appt.patientName} ({appt.phone})
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-black/5">
                        <button
                          type="button"
                          onClick={() => handleReschedule(appt)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#006c28]/40 text-[#006c28] text-xs font-bold hover:bg-[#006c28] hover:text-white transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() => cancelAppointment(appt.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#e53d34]/30 text-[#e53d34] text-xs font-bold hover:bg-[#e53d34] hover:text-white transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="schedule-tab"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"
            >
              {/* Left Column: 6 Active Departments + Upcoming (Soon) */}
              <aside className="lg:col-span-4 bg-white rounded-3xl border border-black/8 p-5 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-[#004448]">
                    1. Choose Department
                  </h2>
                  <span className="text-[11px] font-semibold text-[#006c28]">6 Active</span>
                </div>

                <div className="space-y-2.5">
                  {ACTIVE_POSTER_DEPARTMENTS.map((dept) => {
                    const isSelected = selectedDepartment === dept.title;
                    return (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => {
                          setSelectedDepartment(dept.title);
                          setConfirmation(null);
                        }}
                        className={`w-full text-left rounded-2xl p-3.5 border transition-all flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-[#006c28]/8 border-[#006c28] shadow-xs'
                            : 'bg-[#f8fafb] border-black/6 hover:border-[#006c28]/50'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-[#f4faf5] text-[#006c28] flex items-center justify-center shrink-0">
                            <SpecialtyIcon iconName={dept.iconName} className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#004448] truncate">
                              {dept.title}
                            </p>
                            <p className="text-[11px] text-[#666666] truncate">
                              {dept.posterSubtitle}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-white border border-black/8 text-[10px] font-bold text-[#004448]">
                          Doctor: Soon
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Upcoming Departments */}
                <div className="pt-3 border-t border-black/6 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#868686]">
                    Other Specialties (Soon)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {UPCOMING_DEPARTMENTS.slice(0, 6).map((u) => (
                      <span
                        key={u.id}
                        className="px-2.5 py-1 rounded-full bg-[#f1f1f1] text-[10px] font-semibold text-[#666666]"
                      >
                        {u.shortTitle} • Soon
                      </span>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Main Panel */}
              <div className="lg:col-span-8 space-y-6">
                {reschedulingTarget && !confirmation && (
                  <div className="bg-[#006c28]/10 border border-[#006c28]/30 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-[#004448]">
                      Rescheduling <strong>{reschedulingTarget.referenceId}</strong> — pick your new date &amp; slot below.
                    </span>
                    <button
                      type="button"
                      onClick={() => setReschedulingTarget(null)}
                      className="font-bold text-[#e53d34] hover:underline shrink-0"
                    >
                      Cancel Reschedule
                    </button>
                  </div>
                )}

                {confirmation ? (
                  <div className="bg-white rounded-3xl shadow-sm border border-black/8 border-t-4 border-t-[#006c28] p-6 sm:p-8 space-y-6">
                    <div className="flex items-center gap-3 text-[#006c28]">
                      <CheckCircle2 className="w-10 h-10 shrink-0" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider">
                          Appointment Confirmed
                        </p>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#004448]">
                          Booking ID: {confirmation.referenceId}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm text-[#666666]">
                      Confirmed for <strong>{confirmation.patientName}</strong>. Your slot on the calendar is now reserved and marked as Booked.
                    </p>

                    <div className="bg-[#f8fafb] rounded-2xl p-5 border border-black/6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-[11px] font-bold uppercase text-[#868686]">Department</p>
                        <p className="font-bold text-[#004448]">{confirmation.specialty}</p>
                        <p className="text-xs text-[#006c28] font-semibold">
                          {confirmation.doctorName}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase text-[#868686]">
                          Date &amp; Time Slot
                        </p>
                        <p className="font-bold text-[#004448]">
                          {formatFriendlyDate(confirmation.date)} ({confirmation.date})
                        </p>
                        <p className="text-xs font-bold text-[#f1624b]">{confirmation.timeSlot}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase text-[#868686]">
                          Consultation Mode
                        </p>
                        <p className="font-bold text-[#004448]">{confirmation.mode}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase text-[#868686]">Billing</p>
                        <p className="font-bold text-[#006c28]">CGHS Rates</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmation(null);
                          setPatientName('');
                          setPhone('');
                          setNotes('');
                        }}
                        className="px-6 py-2.5 rounded-full bg-[#006c28] text-white text-xs font-bold uppercase"
                      >
                        Back to Calendar
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('bookings')}
                        className="px-6 py-2.5 rounded-full border border-black/12 text-[#004448] text-xs font-bold uppercase hover:border-[#006c28]"
                      >
                        Manage My Scheduled ({appointments.length})
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      <div className="md:col-span-6">
                        <AppointmentCalendar
                          doctor={{
                            ...activeOpdDoctor,
                            name: `${selectedDepartment} OPD`,
                          }}
                          selectedDate={selectedDate}
                          onSelectDate={setSelectedDate}
                          appointments={appointments}
                        />
                      </div>

                      <div className="md:col-span-6 bg-white rounded-2xl border border-black/8 p-5 space-y-4">
                        <div className="flex items-start justify-between gap-2 pb-3 border-b border-black/6">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#006c28]">
                              2. Select Time Slot
                            </p>
                            <h3 className="text-sm font-bold text-[#004448] mt-0.5">
                              {formatFriendlyDate(selectedDate)} ({selectedDate})
                            </h3>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-[#f8fafb] border border-black/6 text-[11px] font-bold text-[#004448]">
                            {currentSchedule.openCount} Open
                          </span>
                        </div>

                        {!currentSchedule.isWorkingDay || currentSchedule.slots.length === 0 ? (
                          <div className="py-6 text-center space-y-3">
                            <Clock className="w-8 h-8 text-[#868686] mx-auto" />
                            <p className="text-sm font-bold text-[#004448]">
                              Regular OPD closed on {formatFriendlyDate(selectedDate)} (Emergency 24x7 Open)
                            </p>
                            {nextAvailableForSelected && (
                              <button
                                type="button"
                                onClick={() => setSelectedDate(nextAvailableForSelected.dateStr)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                Jump to {nextAvailableForSelected.label}
                              </button>
                            )}
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {(['Morning', 'Afternoon', 'Evening'] as SlotPeriod[]).map(
                              (period) => {
                                const list = groupedSlots[period];
                                if (list.length === 0) return null;
                                return (
                                  <div key={period}>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#868686] mb-2">
                                      {period}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                      {list.map((slot) => {
                                        const isAvail = slot.status === 'available';
                                        const isPicked = isAvail && selectedSlot === slot.time;
                                        return (
                                          <button
                                            key={slot.time}
                                            type="button"
                                            disabled={!isAvail}
                                            title={
                                              isAvail
                                                ? `Select ${slot.time}`
                                                : slot.status === 'userbooked'
                                                ? 'Booked by you'
                                                : 'Booked'
                                            }
                                            onClick={() => setSelectedSlot(slot.time)}
                                            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                                              isPicked
                                                ? 'bg-[#006c28] text-white shadow-sm'
                                                : isAvail
                                                ? 'bg-white border border-black/12 text-[#004448] hover:border-[#006c28] hover:text-[#006c28]'
                                                : 'bg-[#f1f1f1] text-[#aaaaaa] line-through cursor-not-allowed'
                                            }`}
                                          >
                                            {slot.time}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              }
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <form
                      onSubmit={handleSubmit}
                      className="bg-white rounded-3xl border border-black/8 p-6 sm:p-7 space-y-5 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/6">
                        <h3 className="text-base font-bold text-[#004448] flex items-center gap-2">
                          <CalendarCheck className="w-5 h-5 text-[#006c28]" />
                          3. Patient Details &amp; Confirmation
                        </h3>
                        <span className="text-xs font-bold text-[#006c28]">
                          {selectedDepartment} •{' '}
                          {selectedSlot
                            ? `${formatFriendlyDate(selectedDate)} at ${selectedSlot}`
                            : 'Select a slot above'}
                        </span>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#004448] mb-1.5">
                          Consultation Mode
                        </label>
                        <div className="flex flex-wrap gap-2.5">
                          {(['In-Person OPD', 'Video Consult'] as ConsultationMode[]).map(
                            (modeOpt) => {
                              const active = selectedMode === modeOpt;
                              return (
                                <button
                                  key={modeOpt}
                                  type="button"
                                  onClick={() => setSelectedMode(modeOpt)}
                                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                                    active
                                      ? 'bg-[#006c28] border-[#006c28] text-white'
                                      : 'bg-white border-black/10 text-[#004448] hover:border-[#006c28]'
                                  }`}
                                >
                                  {modeOpt}
                                </button>
                              );
                            }
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#004448] mb-1">
                            Patient Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            placeholder="Enter patient name"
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
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#004448] mb-1">
                            Email (Optional)
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="patient@example.com"
                            className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#004448] mb-1">
                            Visit Reason / Notes (Optional)
                          </label>
                          <input
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Symptoms or follow-up details"
                            className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-xs text-[#666666] inline-flex items-center gap-1.5">
                          <PhoneCall className="w-4 h-4 text-[#f1624b]" />
                          Emergency cases? Call <strong>+91 90655 17126</strong> (24x7)
                        </p>
                        <button
                          type="submit"
                          disabled={!selectedSlot}
                          className="px-8 py-3 rounded-full bg-[#006c28] hover:bg-[#004448] disabled:bg-[#cccccc] text-white text-xs font-bold uppercase tracking-wide shadow-[0_8px_22px_rgba(0,108,40,0.28)] transition-all"
                        >
                          {reschedulingTarget
                            ? 'Confirm Rescheduled Slot'
                            : 'Confirm Appointment • CGHS Rates'}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
