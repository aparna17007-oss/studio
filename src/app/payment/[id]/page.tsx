import { getAppointmentById } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Calendar, Clock, User, CreditCard, Wallet } from 'lucide-react';
import { format } from 'date-fns';
import { processPayment } from '@/lib/actions';

export default function PaymentPage({ params }: { params: { id: string } }) {
  const appointment = getAppointmentById(params.id);

  if (!appointment) {
    notFound();
  }

  const processPaymentWithId = processPayment.bind(null, appointment.id);

  return (
    <div className="container mx-auto max-w-lg py-12">
      <Card className="shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <Wallet className="w-8 h-8 text-primary" />
            <CardTitle className="font-headline text-3xl">Confirm & Pay</CardTitle>
          </div>
          <CardDescription>
            Review your appointment details and complete your payment to confirm.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
            <User className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Patient</p>
              <p className="font-semibold">{appointment.patientName}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-semibold">{format(new Date(appointment.date), 'EEEE, MMMM dd, yyyy')}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
            <Clock className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="font-semibold">{appointment.time}</p>
            </div>
          </div>
          <Separator />
          <div className="flex justify-between items-center text-lg">
            <span className="text-muted-foreground">Consultation Fee:</span>
            <span className="font-bold text-2xl font-headline">$50.00</span>
          </div>
        </CardContent>
        <CardFooter>
          <form action={processPaymentWithId} className="w-full">
            <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-base">
              <CreditCard className="mr-2 h-5 w-5" /> Pay Now
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
