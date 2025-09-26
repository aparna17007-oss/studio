import { getAppointmentNotificationsAndSuggestions } from '@/ai/flows/appointment-notifications-and-suggestions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Lightbulb } from 'lucide-react';
import type { Appointment, Doctor } from '@/lib/types';

interface AiSuggestionsProps {
  appointments: Appointment[];
  doctor: Doctor;
}

export default async function AiSuggestions({ appointments, doctor }: AiSuggestionsProps) {
  // Mock data for the AI flow
  const upcomingAppointments = appointments
    .map(a => `- ${a.time}: ${a.patientName} for ${a.reason}.`)
    .join('\n');
    
  const currentSchedule = Object.entries(doctor.availability)
    .map(([date, slots]) => `On ${date}: ${slots.join(', ')}`)
    .join('\n');

  // Simple mock patient history
  const patientHistory = `
    - Alice Johnson: Prefers morning appointments. History of hypertension.
    - Bob Williams: Follow-up for seasonal allergies.
    - Charlie Brown: Dental patient, requires 45-minute slots.
    - Diana Prince: New patient consultation.
  `;

  const aiInput = {
    doctorId: doctor.id,
    upcomingAppointments: upcomingAppointments || "No upcoming appointments today.",
    patientHistory,
    currentSchedule,
  };
  
  let suggestions;
  try {
    suggestions = await getAppointmentNotificationsAndSuggestions(aiInput);
  } catch(error) {
     console.error("AI flow failed:", error);
     suggestions = {
        notifications: "Could not retrieve AI-powered notifications at this time.",
        scheduleSuggestions: "Could not retrieve AI-powered suggestions at this time."
     }
  }


  return (
    <div className="space-y-6">
      <Card className="bg-card/80">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0">
          <Bell className="h-5 w-5 text-primary" />
          <CardTitle className="font-headline">Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm whitespace-pre-wrap">{suggestions.notifications}</p>
        </CardContent>
      </Card>
      <Card className="bg-card/80">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0">
          <Lightbulb className="h-5 w-5 text-accent" />
          <CardTitle className="font-headline">Schedule Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm whitespace-pre-wrap">{suggestions.scheduleSuggestions}</p>
        </CardContent>
      </Card>
    </div>
  );
}
