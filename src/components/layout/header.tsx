import { Leaf, Sprout } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 p-4 md:p-6 flex justify-between items-center w-full">
      <div className="flex items-center gap-3">
        <Leaf className="w-8 h-8 text-primary" />
        <h1 className="text-2xl md:text-3xl font-headline font-bold text-primary animate-glow">
          AgroLink
        </h1>
        <p className="hidden md:block text-sm text-primary/80 font-body">The Pop-Up Farmverse</p>
      </div>
      <Avatar>
        <AvatarFallback className="bg-primary/20 text-primary font-bold">
            <Sprout />
        </AvatarFallback>
      </Avatar>
    </header>
  );
}
