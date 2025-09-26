import { getDoctorAndAppointments } from '@/lib/actions';
import AiSuggestions from '@/components/dashboard/ai-suggestions';
import Schedule from '@/components/dashboard/schedule';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { startOfToday, format } from 'date-fns';

export default async function DashboardPage() {
  const { doctor, appointments } = await getDoctorAndAppointments();
  const doctorAvatar = placeholderImages.placeholderImages.find(p => p.id === 'doctor-avatar');

  const today = startOfToday();
  const todayAppointments = appointments.filter(a => a.date === format(today, 'yyyy-MM-dd'));

  if (!doctor) {
    return <div className="container py-8">Doctor not found.</div>;
  }
  
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex items-center gap-4 mb-8">
        {doctorAvatar && (
            <Image 
                src={doctorAvatar.imageUrl}
                alt={doctorAvatar.description}
                width={80}
                height={80}
                className="rounded-full border-4 border-primary/50"
                data-ai-hint={doctorAvatar.imageHint}
            />
        )}
        <div>
            <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
              {doctor.name}'s Dashboard
            </h1>
            <p className="text-muted-foreground text-lg">{format(today, 'EEEE, MMMM do')}</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="font-headline text-2xl font-semibold mb-4">Today's Schedule</h2>
          <Schedule appointments={todayAppointments} />
        </div>
        <div className="lg:col-span-1">
          <h2 className="font-headline text-2xl font-semibold mb-4">AI Assistant</h2>
          <AiSuggestions appointments={todayAppointments} doctor={doctor} />
        </div>
      </div>
    </div>
  );
}
