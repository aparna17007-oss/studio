import Link from 'next/link';
import Logo from './logo';
import { Button } from './ui/button';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Logo />
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Button variant="ghost" asChild>
            <Link href="/">Book Appointment</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Doctor Dashboard</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
