import BookingForm from '@/components/booking-form';

export default function Home() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
          Book Your Appointment
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Effortlessly schedule your visit with Dr. Emily Carter. Choose a date and time that works for you.
        </p>
      </div>
      <BookingForm />
    </div>
  );
}
