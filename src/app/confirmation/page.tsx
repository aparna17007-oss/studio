import { getAppointmentById } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle, Calendar, Clock, User } from 'lucide-react';
import { format } from 'date-fns';

export default function ConfirmationPage({ searchParams }: { searchParams: { appointmentId?: string } }) {
  const appointmentId = searchParams.appointmentId;

  if (!appointmentId) {
    notFound();
  }

  const appointment = getAppointmentById(appointmentId);

  if (!appointment) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-lg py-12 flex flex-col items-center text-center">
      <CheckCircle className="w-20 h-20 text-green-500 mb-4 animate-in fade-in zoom-in" />
      <h1 className="font-headline text-4xl font-bold mb-2">Appointment Confirmed!</h1>
      <p className="text-muted-foreground text-lg mb-8">
        Thank you, {appointment.patientName}. Your appointment has been successfully booked.
      </p>

      <Card className="w-full text-left shadow-lg">
        <CardHeader>
          <CardTitle>Appointment Details</CardTitle>
          <CardDescription>A confirmation has been sent to {appointment.patientEmail}.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <User className="w-5 h-5 text-primary" />
            <p className="font-semibold">{appointment.patientName}</p>
          </div>
          <div className="flex items-center gap-4">
            <Calendar className="w-5 h-5 text-primary" />
            <p className="font-semibold">{format(new Date(appointment.date), 'EEEE, MMMM dd, yyyy')}</p>
          </div>
          <div className="flex items-center gap-4">
            <Clock className="w-5 h-5 text-primary" />
            <p className="font-semibold">{appointment.time}</p>
          </div>
        </CardContent>
      </Card>

      <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
        <Link href="/">Book Another Appointment</Link>
      </Button>
    </div>
  );
}
