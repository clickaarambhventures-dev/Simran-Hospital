import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Lock,
  LogOut,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { SimranLogo } from '../components/SimranLogo';
import { ACTIVE_POSTER_DEPARTMENTS } from '../data/specialties';
import { ConsultationMode, DOCTORS, SlotPeriod } from '../data/doctors';
import {
  AppointmentStatus,
  DemoAppointment,
  cancelAppointment,
  formatDateKey,
  formatFriendlyDate,
  getAppointments,
  getDoctorDaySchedule,
  getNextAvailableSlot,
  saveAppointment,
  updateAppointmentStatus,
} from '../utils/appointmentStorage';
import { AppointmentCalendar } from '../components/AppointmentCalendar';
import { SpecialtyIcon } from '../components/SpecialtyVisual';

const SESSION_KEY = 'simran_reception_logged_in';

const STATUS_BADGE: Record<AppointmentStatus, string> = {
  Pending: 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-[#006c28]/12 text-[#006c28]',
  'Checked-In': 'bg-blue-100 text-blue-800',
  Completed: 'bg-[#f4faf5] text-[#004448] border border-[#006c28]/25',
  Cancelled: 'bg-red-100 text-[#e53d34]',
};

export const ReceptionLoginPage: React.FC = () => {
  const [loggedIn, setLoggedIn] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(SESSION_KEY) === 'true';
  });
  const [staffId, setStaffId] = useState('reception@simranhospital.in');
  const [pin, setPin] = useState('');
  const [loginError, setLoginError] = useState('');

  const [portalTab, setPortalTab] = useState<'book' | 'queue'>('book');
  const [appointments, setAppointments] = useState<DemoAppointment[]>(() => getAppointments());

  // Booking Scheduler State inside Reception Login
  const todayStr = formatDateKey(new Date());
  const activeOpdDoctor = DOCTORS[8];
  const [selectedDepartment, setSelectedDepartment] = useState<string>(
    ACTIVE_POSTER_DEPARTMENTS[0].title
  );
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [selectedMode, setSelectedMode] = useState<ConsultationMode>('In-Person OPD');
  const [initialStatus, setInitialStatus] = useState<'Confirmed' | 'Checked-In'>('Confirmed');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [bookedConfirm, setBookedConfirm] = useState<DemoAppointment | null>(null);

  // Queue Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | AppointmentStatus>('All');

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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      staffId.trim().toLowerCase() === 'reception@simranhospital.in' &&
      pin.trim() === '2026'
    ) {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
      setLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid Reception ID or PIN. Use reception@simranhospital.in / PIN 2026.');
    }
  };

  const handleQuickDemoLogin = () => {
    setStaffId('reception@simranhospital.in');
    setPin('2026');
    window.sessionStorage.setItem(SESSION_KEY, 'true');
    setLoggedIn(true);
    setLoginError('');
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setLoggedIn(false);
    setPin('');
  };

  const handleBookFromReception = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;
    const slotObj = currentSchedule.slots.find((s) => s.time === selectedSlot);
    if (!slotObj || slotObj.status !== 'available') return;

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
      notes: notes || undefined,
      status: initialStatus,
    });

    setBookedConfirm(saved);
    setPatientName('');
    setPhone('');
    setNotes('');
  };

  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((a) => {
      if (deptFilter !== 'All' && a.specialty !== deptFilter) return false;
      if (statusFilter !== 'All' && a.status !== statusFilter) return false;
      if (
        q &&
        !a.patientName.toLowerCase().includes(q) &&
        !a.phone.toLowerCase().includes(q) &&
        !a.referenceId.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [appointments, searchQuery, deptFilter, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: appointments.length,
      confirmed: appointments.filter((a) => a.status === 'Confirmed').length,
      checkedIn: appointments.filter((a) => a.status === 'Checked-In').length,
      completed: appointments.filter((a) => a.status === 'Completed').length,
    };
  }, [appointments]);

  return (
    <div className="min-h-screen bg-[#f4faf5] flex flex-col">
      {/* Standalone Portal Top Bar */}
      <header className="bg-white border-b border-black/8 sticky top-0 z-30">
        <div className="max-w-[1240px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SimranLogo compact />
            <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#006c28]/10 text-[#006c28] text-xs font-bold">
              Reception Login Window
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-black/10 text-xs font-bold text-[#004448] hover:border-[#006c28]"
            >
              Public Website <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            {loggedIn && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f1f1f1] hover:bg-[#e53d34] hover:text-white text-xs font-bold text-[#004448] transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 py-8 sm:py-10">
        {!loggedIn ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl border border-black/6 overflow-hidden mt-4">
            <div className="bg-gradient-to-r from-[#004448] to-[#006c28] text-white p-6 text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold">Reception Login</h1>
              <p className="text-xs text-white/85">
                Simran Hospital • Book &amp; Manage OPD Appointments
              </p>
            </div>

            <form onSubmit={handleLogin} className="p-6 space-y-4">
              {loginError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#e53d34]">
                  {loginError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#004448] mb-1">
                  Reception ID / Email
                </label>
                <input
                  type="email"
                  required
                  value={staffId}
                  onChange={(e) => setStaffId(e.target.value)}
                  className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#004448] mb-1">
                  Passcode / PIN
                </label>
                <input
                  type="password"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN (2026)"
                  className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs font-bold uppercase tracking-wide transition-colors"
              >
                Sign In to Reception Desk
              </button>

              <div className="pt-3 border-t border-black/6 text-center space-y-2">
                <p className="text-[11px] text-[#666666]">
                  Demo Credentials: <strong>reception@simranhospital.in</strong> • PIN:{' '}
                  <strong>2026</strong>
                </p>
                <button
                  type="button"
                  onClick={handleQuickDemoLogin}
                  className="px-4 py-1.5 rounded-full bg-[#f4faf5] border border-[#006c28]/25 text-[#006c28] text-xs font-bold hover:bg-[#006c28] hover:text-white transition-colors"
                >
                  1-Click Demo Login
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Top Bar + Portal Mode Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-[#004448]">
                  Reception Login — Appointment Desk
                </h1>
                <p className="text-xs text-[#666666] mt-0.5">
                  Shokhara, Barauni • Book patient appointments &amp; manage live OPD queue
                </p>
              </div>

              <div className="inline-flex bg-white p-1.5 rounded-full border border-black/8 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setPortalTab('book')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    portalTab === 'book'
                      ? 'bg-[#006c28] text-white shadow-xs'
                      : 'text-[#666666] hover:text-[#004448]'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  Book Appointment
                </button>
                <button
                  type="button"
                  onClick={() => setPortalTab('queue')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    portalTab === 'queue'
                      ? 'bg-[#006c28] text-white shadow-xs'
                      : 'text-[#666666] hover:text-[#004448]'
                  }`}
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  Appointment Queue ({appointments.length})
                </button>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Bookings', val: stats.total, icon: CalendarCheck },
                { label: 'Confirmed', val: stats.confirmed, icon: ClipboardCheck },
                { label: 'Checked-In', val: stats.checkedIn, icon: UserCheck },
                { label: 'Completed', val: stats.completed, icon: CheckCircle2 },
              ].map(({ label, val, icon: Icon }) => (
                <div
                  key={label}
                  className="bg-white rounded-2xl border border-black/6 p-4 flex items-center gap-3.5 shadow-2xs"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#006c28]/10 text-[#006c28] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-[#004448]">{val}</p>
                    <p className="text-xs text-[#666666] font-semibold">{label}</p>
                  </div>
                </div>
              ))}
            </div>

            {portalTab === 'book' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Department Selector */}
                <aside className="lg:col-span-4 bg-white rounded-3xl border border-black/8 p-5 space-y-3 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-[#004448]">
                      1. Select Department
                    </h2>
                    <span className="text-[11px] font-bold text-[#006c28]">6 Active</span>
                  </div>
                  <div className="space-y-2.5">
                    {ACTIVE_POSTER_DEPARTMENTS.map((dept) => {
                      const active = selectedDepartment === dept.title;
                      return (
                        <button
                          key={dept.id}
                          type="button"
                          onClick={() => {
                            setSelectedDepartment(dept.title);
                            setBookedConfirm(null);
                          }}
                          className={`w-full text-left rounded-2xl p-3.5 border transition-all flex items-center justify-between gap-3 ${
                            active
                              ? 'bg-[#006c28]/8 border-[#006c28] shadow-xs'
                              : 'bg-[#f8fafb] border-black/6 hover:border-[#006c28]/40'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-[#f4faf5] text-[#006c28] flex items-center justify-center shrink-0">
                              <SpecialtyIcon iconName={dept.iconName} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#004448] truncate">
                                {dept.title}
                              </p>
                              <p className="text-[10px] text-[#666666] truncate">
                                {dept.posterSubtitle}
                              </p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-black/8 text-[#004448]">
                            Soon
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </aside>

                {/* Right: Calendar + Slot Picker + Patient Form */}
                <div className="lg:col-span-8 space-y-6">
                  {bookedConfirm ? (
                    <div className="bg-white rounded-3xl border border-black/8 border-t-4 border-t-[#006c28] p-6 sm:p-8 space-y-5 shadow-sm">
                      <div className="flex items-center gap-3 text-[#006c28]">
                        <CheckCircle2 className="w-10 h-10 shrink-0" />
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider">
                            Appointment Saved in Reception Queue
                          </p>
                          <h2 className="text-xl font-bold text-[#004448]">
                            Booking ID: {bookedConfirm.referenceId}
                          </h2>
                        </div>
                      </div>
                      <div className="bg-[#f8fafb] rounded-2xl p-4 border border-black/5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <p>
                          <strong>Patient:</strong> {bookedConfirm.patientName} ({bookedConfirm.phone})
                        </p>
                        <p>
                          <strong>Department:</strong> {bookedConfirm.specialty}
                        </p>
                        <p>
                          <strong>Date &amp; Slot:</strong> {formatFriendlyDate(bookedConfirm.date)} •{' '}
                          {bookedConfirm.timeSlot}
                        </p>
                        <p>
                          <strong>Status:</strong> {bookedConfirm.status} • CGHS Rates
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => setBookedConfirm(null)}
                          className="px-5 py-2.5 rounded-full bg-[#006c28] text-white text-xs font-bold"
                        >
                          Book Another Appointment
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setBookedConfirm(null);
                            setPortalTab('queue');
                          }}
                          className="px-5 py-2.5 rounded-full border border-black/12 text-[#004448] text-xs font-bold"
                        >
                          View in Appointment Queue ({appointments.length})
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
                                2. Pick Time Slot
                              </p>
                              <h3 className="text-sm font-bold text-[#004448]">
                                {formatFriendlyDate(selectedDate)} ({selectedDate})
                              </h3>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-[#f8fafb] border border-black/6 text-[11px] font-bold text-[#004448]">
                              {currentSchedule.openCount} Open
                            </span>
                          </div>

                          {!currentSchedule.isWorkingDay || currentSchedule.slots.length === 0 ? (
                            <div className="py-5 text-center space-y-3">
                              <Clock className="w-7 h-7 text-[#868686] mx-auto" />
                              <p className="text-xs font-bold text-[#004448]">
                                Regular OPD closed on {formatFriendlyDate(selectedDate)}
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
                            <div className="space-y-3.5">
                              {(['Morning', 'Afternoon', 'Evening'] as SlotPeriod[]).map(
                                (period) => {
                                  const list = groupedSlots[period];
                                  if (list.length === 0) return null;
                                  return (
                                    <div key={period}>
                                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#868686] mb-1.5">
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
                                              onClick={() => setSelectedSlot(slot.time)}
                                              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                                                isPicked
                                                  ? 'bg-[#006c28] text-white shadow-sm'
                                                  : isAvail
                                                  ? 'bg-white border border-black/12 text-[#004448] hover:border-[#006c28]'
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
                        onSubmit={handleBookFromReception}
                        className="bg-white rounded-3xl border border-black/8 p-6 space-y-4 shadow-2xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/6">
                          <h3 className="text-base font-bold text-[#004448]">
                            3. Patient Registration &amp; Appointment Details
                          </h3>
                          <span className="text-xs font-bold text-[#006c28]">
                            {selectedDepartment} • {selectedSlot || 'Select slot'}
                          </span>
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

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-[#004448] mb-1">
                              Visit Type
                            </label>
                            <select
                              value={selectedMode}
                              onChange={(e) =>
                                setSelectedMode(e.target.value as ConsultationMode)
                              }
                              className="w-full border border-black/10 rounded-xl px-3 py-2.5 text-xs bg-[#f8fafb]"
                            >
                              <option value="In-Person OPD">In-Person OPD</option>
                              <option value="Video Consult">Video Consult</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-[#004448] mb-1">
                              Initial Queue Status
                            </label>
                            <select
                              value={initialStatus}
                              onChange={(e) =>
                                setInitialStatus(
                                  e.target.value as 'Confirmed' | 'Checked-In'
                                )
                              }
                              className="w-full border border-black/10 rounded-xl px-3 py-2.5 text-xs bg-[#f8fafb]"
                            >
                              <option value="Confirmed">Confirmed (Scheduled)</option>
                              <option value="Checked-In">Checked-In (Walk-In)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-[#004448] mb-1">
                              Notes (Optional)
                            </label>
                            <input
                              type="text"
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              placeholder="Symptoms / token info"
                              className="w-full border border-black/10 rounded-xl px-3 py-2.5 text-xs bg-[#f8fafb]"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end pt-2">
                          <button
                            type="submit"
                            disabled={!selectedSlot}
                            className="px-7 py-3 rounded-full bg-[#006c28] hover:bg-[#004448] disabled:bg-[#cccccc] text-white text-xs font-bold uppercase tracking-wide transition-colors"
                          >
                            Book Appointment • CGHS Rates
                          </button>
                        </div>
                      </form>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-black/6 p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                  <div className="md:col-span-5 relative">
                    <Search className="w-4 h-4 text-[#868686] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search patient name, phone, or SMR ID..."
                      className="w-full border border-black/10 rounded-xl pl-10 pr-3 py-2 text-xs bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <select
                      value={deptFilter}
                      onChange={(e) => setDeptFilter(e.target.value)}
                      className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    >
                      <option value="All">All Departments</option>
                      {ACTIVE_POSTER_DEPARTMENTS.map((d) => (
                        <option key={d.id} value={d.title}>
                          {d.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-3">
                    <select
                      value={statusFilter}
                      onChange={(e) =>
                        setStatusFilter(e.target.value as 'All' | AppointmentStatus)
                      }
                      className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Checked-In">Checked-In</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {filteredAppointments.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-black/6 p-12 text-center space-y-3">
                    <p className="text-base font-bold text-[#004448]">No appointments in queue</p>
                    <p className="text-xs text-[#666666]">
                      Book an appointment from the Book Appointment tab or from the main website to see it here.
                    </p>
                    <button
                      type="button"
                      onClick={() => setPortalTab('book')}
                      className="px-5 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold"
                    >
                      + Book Appointment
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredAppointments.map((appt) => (
                      <div
                        key={appt.id}
                        className="bg-white rounded-2xl border border-black/6 p-4 sm:p-5 shadow-2xs flex flex-wrap items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#f4faf5] text-[#004448] border border-black/8 text-[11px] font-bold">
                              {appt.referenceId}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                STATUS_BADGE[appt.status]
                              }`}
                            >
                              {appt.status}
                            </span>
                            <span className="text-xs font-semibold text-[#006c28]">
                              {appt.specialty}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-[#004448]">
                            {appt.patientName}{' '}
                            <span className="text-xs font-normal text-[#666666]">
                              ({appt.phone})
                            </span>
                          </h3>
                          <p className="text-xs text-[#666666]">
                            {formatFriendlyDate(appt.date)} ({appt.date}) •{' '}
                            <strong>{appt.timeSlot}</strong> • {appt.mode}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {appt.status !== 'Checked-In' && appt.status !== 'Completed' && (
                            <button
                              type="button"
                              onClick={() => updateAppointmentStatus(appt.id, 'Checked-In')}
                              className="px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold hover:bg-blue-700"
                            >
                              Check In
                            </button>
                          )}
                          {appt.status !== 'Completed' && appt.status !== 'Cancelled' && (
                            <button
                              type="button"
                              onClick={() => updateAppointmentStatus(appt.id, 'Completed')}
                              className="px-3.5 py-1.5 rounded-full bg-[#006c28] text-white text-xs font-bold hover:bg-[#004448]"
                            >
                              Complete
                            </button>
                          )}
                          {appt.status !== 'Cancelled' && appt.status !== 'Completed' && (
                            <button
                              type="button"
                              onClick={() => updateAppointmentStatus(appt.id, 'Cancelled')}
                              className="px-3.5 py-1.5 rounded-full border border-[#e53d34]/35 text-[#e53d34] text-xs font-bold hover:bg-[#e53d34] hover:text-white"
                            >
                              Cancel
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => cancelAppointment(appt.id)}
                            title="Remove record"
                            className="p-2 rounded-full bg-[#f1f1f1] text-[#666666] hover:text-[#e53d34]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
