export type Appointment = {
  id: string;
  patientName: string;
  patientEmail: string;
  date: string; // ISO string
  time: string;
  reason: string;
  status: 'Pending Payment' | 'Confirmed' | 'Completed' | 'Cancelled';
};

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  availability: Record<string, string[]>; // Date string -> array of times
};
