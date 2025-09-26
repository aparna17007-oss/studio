'use server';

import { z } from 'zod';
import { addAppointment, getAppointments, getDoctor, updateAppointmentStatus } from './data';
import { redirect } from 'next/navigation';
import { formatISO } from 'date-fns';

const BookingSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  patientName: z.string().min(1, 'Your name is required'),
  patientEmail: z.string().email('Invalid email address'),
  reason: z.string().min(1, 'Reason for visit is required'),
});

export async function bookAppointment(formData: FormData) {
  const rawFormData = Object.fromEntries(formData.entries());
  
  const validatedFields = BookingSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    // This is a simplified error handling. In a real app, you'd return this to the form.
    console.error(validatedFields.error.flatten().fieldErrors);
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const newAppointment = addAppointment({
    ...validatedFields.data,
    date: formatISO(new Date(validatedFields.data.date), { representation: 'date'}),
  });

  redirect(`/payment/${newAppointment.id}`);
}

export async function processPayment(appointmentId: string) {
    if (!appointmentId) {
        throw new Error('Appointment ID is required.');
    }
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    updateAppointmentStatus(appointmentId, 'Confirmed');

    redirect(`/confirmation?appointmentId=${appointmentId}`);
}

export async function getDoctorAndAppointments() {
  const doctor = getDoctor('1');
  const allAppointments = getAppointments();
  return { doctor, appointments: allAppointments };
}
