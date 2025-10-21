import Header from '@/components/layout/header';
import Dashboard from '@/components/dashboard/dashboard';
import { Leaf } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen text-foreground overflow-hidden">
       {/* Background decorative elements */}
      <div className="absolute inset-0 z-0 opacity-10">
         {/* Soft glowing shapes */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/30 rounded-full mix-blend-soft-light filter blur-3xl opacity-40 animate-float"></div>
        <div className="absolute bottom-0 -right-4 w-72 h-72 bg-accent/30 rounded-full mix-blend-soft-light filter blur-3xl opacity-40 animate-float animation-delay-4000"></div>

        {/* Floating leaves */}
        <Leaf className="absolute -top-24 -left-24 w-96 h-96 text-primary/20 -rotate-45 animate-float animation-delay-2000" />
        <Leaf className="absolute -bottom-24 -right-24 w-96 h-96 text-primary/20 rotate-[135deg] animate-float" />
      </div>
      <main className="relative z-10 flex-1 flex flex-col items-center p-4 md:p-8">
        <Header />
        <Dashboard />
      </main>
    </div>
  );
}
