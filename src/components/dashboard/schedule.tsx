'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { Appointment } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Clock, User, MessageSquare } from 'lucide-react';

interface ScheduleProps {
  appointments: Appointment[];
}

export default function Schedule({ appointments }: ScheduleProps) {
  if (appointments.length === 0) {
    return (
      <Card className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">No appointments scheduled for today.</p>
      </Card>
    );
  }

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Time</TableHead>
            <TableHead>Patient</TableHead>
            <TableHead>Reason</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {appointments.sort((a,b) => a.time.localeCompare(b.time)).map((appointment) => (
            <TableRow key={appointment.id}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    {appointment.time}
                </div>
              </TableCell>
              <TableCell>
                 <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    {appointment.patientName}
                </div>
              </TableCell>
              <TableCell>
                 <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    {appointment.reason}
                </div>
              </TableCell>
              <TableCell className="text-right">
                <Badge
                  variant="outline"
                  className={cn({
                    'bg-green-100 text-green-800 border-green-300': appointment.status === 'Confirmed',
                    'bg-yellow-100 text-yellow-800 border-yellow-300': appointment.status === 'Pending Payment',
                    'bg-blue-100 text-blue-800 border-blue-300': appointment.status === 'Completed',
                    'bg-red-100 text-red-800 border-red-300': appointment.status === 'Cancelled',
                  })}
                >
                  {appointment.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
