'use server';
/**
 * @fileOverview An AI agent that provides doctors with appointment reminders and schedule optimization suggestions.
 *
 * - getAppointmentNotificationsAndSuggestions - A function that generates appointment reminders and schedule adjustments.
 * - AppointmentNotificationsAndSuggestionsInput - The input type for the getAppointmentNotificationsAndSuggestions function.
 * - AppointmentNotificationsAndSuggestionsOutput - The return type for the getAppointmentNotificationsAndSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AppointmentNotificationsAndSuggestionsInputSchema = z.object({
  doctorId: z.string().describe('The ID of the doctor.'),
  upcomingAppointments: z.string().describe('Details of upcoming appointments, including patient information, appointment time, and purpose.'),
  patientHistory: z.string().describe('Summary of patient history and preferences.'),
  currentSchedule: z.string().describe('The current daily schedule of the doctor.'),
});
export type AppointmentNotificationsAndSuggestionsInput = z.infer<typeof AppointmentNotificationsAndSuggestionsInputSchema>;

const AppointmentNotificationsAndSuggestionsOutputSchema = z.object({
  notifications: z.string().describe('Reasoning-based notifications reminding the doctor of upcoming appointments.'),
  scheduleSuggestions: z.string().describe('Suggestions for optimal schedule adjustments, considering patient history and preferences.'),
});
export type AppointmentNotificationsAndSuggestionsOutput = z.infer<typeof AppointmentNotificationsAndSuggestionsOutputSchema>;

export async function getAppointmentNotificationsAndSuggestions(input: AppointmentNotificationsAndSuggestionsInput): Promise<AppointmentNotificationsAndSuggestionsOutput> {
  return appointmentNotificationsAndSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'appointmentNotificationsAndSuggestionsPrompt',
  input: {schema: AppointmentNotificationsAndSuggestionsInputSchema},
  output: {schema: AppointmentNotificationsAndSuggestionsOutputSchema},
  prompt: `You are an AI assistant helping doctors manage their appointments effectively.

  Given the following information, provide reasoning-based notifications to remind the doctor of upcoming appointments and suggest optimal schedule adjustments.
  Consider patient history and preferences when making suggestions.

  Doctor ID: {{{doctorId}}}
  Upcoming Appointments: {{{upcomingAppointments}}}
  Patient History: {{{patientHistory}}}
  Current Schedule: {{{currentSchedule}}}

  Notifications:
  Schedule Suggestions: `,
});

const appointmentNotificationsAndSuggestionsFlow = ai.defineFlow(
  {
    name: 'appointmentNotificationsAndSuggestionsFlow',
    inputSchema: AppointmentNotificationsAndSuggestionsInputSchema,
    outputSchema: AppointmentNotificationsAndSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
