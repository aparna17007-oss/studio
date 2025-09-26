import { Stethoscope } from 'lucide-react';
import Link from 'next/link';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Stethoscope className="h-7 w-7 text-primary" />
      <span className="font-headline text-xl font-bold tracking-tight">
        MediBook
      </span>
    </Link>
  );
};

export default Logo;
