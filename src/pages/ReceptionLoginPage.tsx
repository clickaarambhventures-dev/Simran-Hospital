import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Lock,
  LogOut,
  Plus,
  Search,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { SimranLogo } from '../components/SimranLogo';
import { ACTIVE_POSTER_DEPARTMENTS } from '../data/specialties';
import { DOCTORS, SlotPeriod } from '../data/doctors';
import {
  AppointmentStatus,
  DemoAppointment,
  cancelAppointment,
  formatDateKey,
  formatFriendlyDate,
  getAppointments,
  saveAppointment,
  updateAppointmentStatus,
} from '../utils/appointmentStorage';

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

  const [appointments, setAppointments] = useState<DemoAppointment[]>(() => getAppointments());
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | AppointmentStatus>('All');

  const [walkInOpen, setWalkInOpen] = useState(false);
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInDept, setWalkInDept] = useState(ACTIVE_POSTER_DEPARTMENTS[0].title);
  const [walkInDate, setWalkInDate] = useState(formatDateKey(new Date()));
  const [walkInSlot, setWalkInSlot] = useState('10:30 AM');

  useEffect(() => {
    const sync = () => setAppointments(getAppointments());
    window.addEventListener('simran-appointments-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('simran-appointments-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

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

  const handleWalkInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dutyDoc = DOCTORS[8];
    const hourNum = parseInt(walkInSlot.split(':')[0], 10);
    const isPM = walkInSlot.includes('PM');
    const period: SlotPeriod =
      !isPM ? 'Morning' : hourNum >= 5 && hourNum !== 12 ? 'Evening' : 'Afternoon';

    saveAppointment({
      doctorId: dutyDoc.id,
      doctorName: `Senior OPD Specialist (${walkInDept})`,
      specialty: walkInDept,
      date: walkInDate,
      timeSlot: walkInSlot,
      period,
      mode: 'In-Person OPD',
      fee: dutyDoc.consultationFee,
      patientName: walkInName,
      phone: walkInPhone,
      status: 'Checked-In',
    });
    setWalkInName('');
    setWalkInPhone('');
    setWalkInOpen(false);
  };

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

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 py-8 sm:py-12">
        {!loggedIn ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl border border-black/6 overflow-hidden">
            <div className="bg-gradient-to-r from-[#004448] to-[#006c28] text-white p-6 text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold">Reception Login</h1>
              <p className="text-xs text-white/85">
                Simran Hospital • Front-Desk OPD &amp; Appointment Queue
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
            {/* Dashboard Header & Walk-In Trigger */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-[#004448]">
                  Reception Desk — Live Appointment Queue
                </h1>
                <p className="text-xs text-[#666666] mt-0.5">
                  Shokhara, Barauni • Syncs automatically with public bookings on Book Appointment
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWalkInOpen(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs font-bold shadow-sm transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Walk-In Patient
              </button>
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

            {/* Filters */}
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

            {/* Appointments List */}
            {filteredAppointments.length === 0 ? (
              <div className="bg-white rounded-3xl border border-black/6 p-12 text-center space-y-2">
                <p className="text-base font-bold text-[#004448]">No appointments in queue</p>
                <p className="text-xs text-[#666666]">
                  Appointments booked from the main website or via Walk-In Registration appear here immediately.
                </p>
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
                        <span className="text-xs font-normal text-[#666666]">({appt.phone})</span>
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
      </main>

      {/* Walk-In Modal */}
      {walkInOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setWalkInOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#006c28] text-white px-5 py-4 flex items-center justify-between">
              <h3 className="text-base font-bold">Register Walk-In Patient</h3>
              <button
                type="button"
                onClick={() => setWalkInOpen(false)}
                className="p-1 rounded-full hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleWalkInSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#004448] mb-1">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={walkInName}
                  onChange={(e) => setWalkInName(e.target.value)}
                  className="w-full border border-black/10 rounded-xl px-3.5 py-2 text-sm bg-[#f8fafb]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#004448] mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={walkInPhone}
                  onChange={(e) => setWalkInPhone(e.target.value)}
                  className="w-full border border-black/10 rounded-xl px-3.5 py-2 text-sm bg-[#f8fafb]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#004448] mb-1">
                  Department
                </label>
                <select
                  value={walkInDept}
                  onChange={(e) => setWalkInDept(e.target.value)}
                  className="w-full border border-black/10 rounded-xl px-3 py-2 text-sm bg-[#f8fafb]"
                >
                  {ACTIVE_POSTER_DEPARTMENTS.map((d) => (
                    <option key={d.id} value={d.title}>
                      {d.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#004448] mb-1">Date</label>
                  <input
                    type="date"
                    value={walkInDate}
                    onChange={(e) => setWalkInDate(e.target.value)}
                    className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#004448] mb-1">Slot</label>
                  <select
                    value={walkInSlot}
                    onChange={(e) => setWalkInSlot(e.target.value)}
                    className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb]"
                  >
                    <option>09:30 AM</option>
                    <option>10:30 AM</option>
                    <option>02:00 PM</option>
                    <option>05:00 PM</option>
                    <option>06:00 PM</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#006c28] text-white text-xs font-bold uppercase"
              >
                Save &amp; Check In
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
