import Header from '@/components/layout/header';
import Dashboard from '@/components/dashboard/dashboard';
import { Leaf } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen w-full overflow-x-hidden bg-background">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="absolute -z-10 top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-background-pan"></div>
      
      <div className="absolute top-1/4 -left-12 w-32 h-32 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
      <div className="absolute bottom-1/4 -right-12 w-32 h-32 bg-accent/20 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float animation-delay-2000"></div>

      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 pt-24 md:pt-32">
        <Dashboard />
      </main>
    </div>
  );
}
