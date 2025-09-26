import type { Appointment, Doctor } from './types';
import { addDays, formatISO, startOfToday } from 'date-fns';

// In a real app, this would be a database.
export let appointments: Appointment[] = [
  {
    id: '1',
    patientName: 'Alice Johnson',
    patientEmail: 'alice@example.com',
    date: formatISO(startOfToday(), { representation: 'date' }),
    time: '09:00 AM',
    reason: 'Annual Check-up',
    status: 'Confirmed',
  },
  {
    id: '2',
    patientName: 'Bob Williams',
    patientEmail: 'bob@example.com',
    date: formatISO(startOfToday(), { representation: 'date' }),
    time: '10:00 AM',
    reason: 'Follow-up',
    status: 'Confirmed',
  },
  {
    id: '3',
    patientName: 'Charlie Brown',
    patientEmail: 'charlie@example.com',
    date: formatISO(startOfToday(), { representation: 'date' }),
    time: '11:00 AM',
    reason: 'Dental Cleaning',
    status: 'Pending Payment',
  },
  {
    id: '4',
    patientName: 'Diana Prince',
    patientEmail: 'diana@example.com',
    date: formatISO(addDays(startOfToday(), 1), { representation: 'date' }),
    time: '09:30 AM',
    reason: 'Consultation',
    status: 'Confirmed',
  },
];

const todayStr = formatISO(startOfToday(), { representation: 'date' });
const tomorrowStr = formatISO(addDays(startOfToday(), 1), { representation: 'date' });

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Emily Carter',
    specialty: 'General Practice',
    availability: {
      [todayStr]: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      [tomorrowStr]: ['09:30 AM', '10:30 AM', '11:30 AM', '02:30 PM', '03:30 PM'],
      [formatISO(addDays(startOfToday(), 2), { representation: 'date' })]: ['09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'],
      [formatISO(addDays(startOfToday(), 3), { representation: 'date' })]: [],
      [formatISO(addDays(startOfToday(), 4), { representation: 'date' })]: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
    }
  },
];

// Functions to interact with the mock data
export const getDoctor = (id: string) => doctors.find(d => d.id === id);
export const getAppointments = () => appointments;
export const getAppointmentById = (id: string) => appointments.find(a => a.id === id);

export const addAppointment = (appointment: Omit<Appointment, 'id' | 'status'>): Appointment => {
  const newAppointment: Appointment = {
    ...appointment,
    id: (appointments.length + 1).toString(),
    status: 'Pending Payment',
  };
  appointments.push(newAppointment);
  return newAppointment;
};

export const updateAppointmentStatus = (id: string, status: Appointment['status']): Appointment | undefined => {
  const appointmentIndex = appointments.findIndex(a => a.id === id);
  if (appointmentIndex > -1) {
    appointments[appointmentIndex].status = status;
    return appointments[appointmentIndex];
  }
  return undefined;
}
