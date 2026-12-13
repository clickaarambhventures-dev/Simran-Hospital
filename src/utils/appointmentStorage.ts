import { ConsultationMode, Doctor, SlotPeriod } from '../data/doctors';

export const APPOINTMENTS_STORAGE_KEY = 'simran_demo_appointments';

export type AppointmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Checked-In'
  | 'Completed'
  | 'Cancelled';

export interface DemoAppointment {
  id: string;
  referenceId: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  period: SlotPeriod;
  mode: ConsultationMode;
  fee: number;
  patientName: string;
  phone: string;
  email?: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface ComputedSlot {
  time: string;
  period: SlotPeriod;
  status: 'available' | 'prebooked' | 'userbooked';
}

export interface DoctorDaySchedule {
  isWorkingDay: boolean;
  slots: ComputedSlot[];
  openCount: number;
}

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(dateStr: string, days: number): string {
  const d = parseDateKey(dateStr);
  d.setDate(d.getDate() + days);
  return formatDateKey(d);
}

export function formatFriendlyDate(dateStr: string): string {
  const todayStr = formatDateKey(new Date());
  const tomorrowStr = addDays(todayStr, 1);
  if (dateStr === todayStr) return 'Today';
  if (dateStr === tomorrowStr) return 'Tomorrow';
  const d = parseDateKey(dateStr);
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function getAppointments(): DemoAppointment[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      ...item,
      status: item.status || 'Confirmed',
    }));
  } catch {
    return [];
  }
}

export function saveAppointment(
  payload: Omit<DemoAppointment, 'id' | 'referenceId' | 'createdAt' | 'status'> & {
    status?: AppointmentStatus;
  }
): DemoAppointment {
  const existing = getAppointments();
  const newAppt: DemoAppointment = {
    ...payload,
    status: payload.status || 'Confirmed',
    id: `appt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    referenceId: `SMR-${Math.floor(100000 + Math.random() * 900000)}`,
    createdAt: new Date().toISOString(),
  };
  const updated = [newAppt, ...existing];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('simran-appointments-updated'));
  }
  return newAppt;
}

export function updateAppointmentStatus(id: string, status: AppointmentStatus): void {
  const existing = getAppointments();
  const updated = existing.map((a) => (a.id === id ? { ...a, status } : a));
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('simran-appointments-updated'));
  }
}

export function cancelAppointment(id: string): void {
  const existing = getAppointments();
  const updated = existing.filter((a) => a.id !== id);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('simran-appointments-updated'));
  }
}

export function getDoctorDaySchedule(
  doctor: Doctor,
  dateStr: string,
  appointmentsOverride?: DemoAppointment[]
): DoctorDaySchedule {
  const dateObj = parseDateKey(dateStr);
  const todayStr = formatDateKey(new Date());
  if (dateStr < todayStr) {
    return { isWorkingDay: false, slots: [], openCount: 0 };
  }

  const dayOfWeek = dateObj.getDay();
  if (!doctor.availableDays.includes(dayOfWeek)) {
    return { isWorkingDay: false, slots: [], openCount: 0 };
  }

  const allAppts = appointmentsOverride ?? getAppointments();
  const userBookedForDay = new Set(
    allAppts
      .filter(
        (a) =>
          a.doctorId === doctor.id &&
          a.date === dateStr &&
          a.status !== 'Cancelled'
      )
      .map((a) => a.timeSlot)
  );

  const daySeed = dateObj.getDate();

  const slots: ComputedSlot[] = doctor.timeSlots.map((slot, index) => {
    if (userBookedForDay.has(slot.time)) {
      return { time: slot.time, period: slot.period, status: 'userbooked' };
    }
    const isPatternBusy =
      doctor.bookedSlotsPattern.includes(
        (index + (daySeed % 2)) % doctor.timeSlots.length
      ) && doctor.bookedSlotsPattern.includes(index);

    const deterministicBusy =
      doctor.bookedSlotsPattern.includes(index) && (daySeed + index) % 2 === 0;

    if (isPatternBusy || deterministicBusy) {
      return { time: slot.time, period: slot.period, status: 'prebooked' };
    }

    return { time: slot.time, period: slot.period, status: 'available' };
  });

  const openCount = slots.filter((s) => s.status === 'available').length;
  return { isWorkingDay: true, slots, openCount };
}

export function getNextAvailableSlot(
  doctor: Doctor,
  fromDateStr?: string,
  maxDays = 21,
  appointmentsOverride?: DemoAppointment[]
): { dateStr: string; time: string; label: string; openCount: number } | null {
  const start = fromDateStr || formatDateKey(new Date());
  const appts = appointmentsOverride ?? getAppointments();

  for (let offset = 0; offset < maxDays; offset++) {
    const candidateDate = addDays(start, offset);
    const schedule = getDoctorDaySchedule(doctor, candidateDate, appts);
    if (schedule.isWorkingDay && schedule.openCount > 0) {
      const firstOpen = schedule.slots.find((s) => s.status === 'available');
      if (firstOpen) {
        return {
          dateStr: candidateDate,
          time: firstOpen.time,
          label: `${formatFriendlyDate(candidateDate)} • ${firstOpen.time}`,
          openCount: schedule.openCount,
        };
      }
    }
  }
  return null;
}
