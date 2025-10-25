import Link from 'next/link';
import { Bus } from 'lucide-react';
import AuthButton from './auth-button';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Bus className="h-6 w-6 text-primary" />
          <span className="font-bold inline-block text-lg">BusConnect</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
            <AuthButton />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
