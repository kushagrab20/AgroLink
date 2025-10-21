import Header from '@/components/layout/header';
import Dashboard from '@/components/dashboard/dashboard';
import { Leaf } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background/80 text-foreground overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
        <Leaf className="absolute -top-24 -left-24 w-96 h-96 text-primary/20 -rotate-45" />
        <Leaf className="absolute -bottom-24 -right-24 w-96 h-96 text-primary/20 rotate-[135deg]" />
      </div>
      <main className="relative z-10 flex-1 flex flex-col items-center p-4 md:p-8">
        <Header />
        <Dashboard />
      </main>
    </div>
  );
}
