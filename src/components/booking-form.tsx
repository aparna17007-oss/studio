'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format, parseISO } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { bookAppointment } from '@/lib/actions';
import { getDoctor, getAppointments } from '@/lib/data';

const BookingSchema = z.object({
  date: z.date({
    required_error: 'A date is required.',
  }),
  time: z.string().min(1, 'Please select a time slot.'),
  patientName: z.string().min(2, 'Name must be at least 2 characters.'),
  patientEmail: z.string().email('Please enter a valid email.'),
  reason: z.string().min(5, 'Please provide a brief reason for your visit.'),
});

type BookingFormData = z.infer<typeof BookingSchema>;

const doctor = getDoctor('1');
const allAppointments = getAppointments();

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(BookingSchema),
    defaultValues: {
      patientName: '',
      patientEmail: '',
      reason: '',
    },
  });

  const selectedDate = watch('date');

  const getAvailableSlots = (date: Date | undefined): string[] => {
    if (!date || !doctor) return [];
    
    const dateStr = format(date, 'yyyy-MM-dd');
    const allSlots = doctor.availability[dateStr] || [];
    const bookedSlots = allAppointments
      .filter(a => a.date === dateStr)
      .map(a => a.time);
      
    return allSlots.filter(slot => !bookedSlots.includes(slot));
  };
  
  const availableSlots = getAvailableSlots(selectedDate);

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    
    const formData = new FormData();
    formData.append('date', data.date.toISOString());
    formData.append('time', data.time);
    formData.append('patientName', data.patientName);
    formData.append('patientEmail', data.patientEmail);
    formData.append('reason', data.reason);
    
    try {
      await bookAppointment(formData);
      toast({
        title: 'Processing...',
        description: 'Redirecting you to the payment page.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with your request.',
      });
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full shadow-lg border-none bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Select a Date & Time</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <Label>1. Choose a Date</Label>
              <Controller
                control={control}
                name="date"
                render={({ field }) => (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={'outline'}
                        className={cn(
                          'w-full justify-start text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={(date) => {
                           field.onChange(date);
                           setValue('time', '');
                        }}
                        disabled={(date) => date < new Date() || !doctor?.availability[format(date, 'yyyy-MM-dd')]}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                )}
              />
              {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
            </div>
            
            <div className="space-y-4">
              <Label>2. Choose an Available Time</Label>
              <Controller
                  control={control}
                  name="time"
                  render={({ field }) => (
                    <div className="grid grid-cols-3 gap-2">
                      {selectedDate && availableSlots.length > 0 ? (
                        availableSlots.map((time) => (
                          <Button
                            key={time}
                            type="button"
                            variant={field.value === time ? 'default' : 'outline'}
                            onClick={() => field.onChange(time)}
                          >
                            {time}
                          </Button>
                        ))
                      ) : (
                        <p className="text-muted-foreground col-span-3">
                          {selectedDate ? 'No available slots for this day.' : 'Please select a date first.'}
                        </p>
                      )}
                    </div>
                  )}
              />
               {errors.time && <p className="text-sm text-destructive">{errors.time.message}</p>}
            </div>
          </div>

          <div className="space-y-4">
             <h3 className="font-headline text-xl font-semibold">3. Your Information</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="patientName">Full Name</Label>
                  <Controller control={control} name="patientName" render={({field}) => <Input id="patientName" placeholder="John Doe" {...field} />} />
                  {errors.patientName && <p className="text-sm text-destructive">{errors.patientName.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="patientEmail">Email Address</Label>
                  <Controller control={control} name="patientEmail" render={({field}) => <Input id="patientEmail" type="email" placeholder="you@example.com" {...field} />} />
                   {errors.patientEmail && <p className="text-sm text-destructive">{errors.patientEmail.message}</p>}
                </div>
             </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Visit</Label>
                 <Controller control={control} name="reason" render={({field}) => <Textarea id="reason" placeholder="e.g., Annual Check-up, tooth pain, etc." {...field} />} />
                {errors.reason && <p className="text-sm text-destructive">{errors.reason.message}</p>}
              </div>
          </div>
          
          <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isSubmitting}>
            {isSubmitting ? 'Processing...' : 'Proceed to Payment'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
