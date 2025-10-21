import Header from '@/components/layout/header';
import Dashboard from '@/components/dashboard/dashboard';
import { Leaf } from '@/components/ui/leaf';

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen w-full overflow-x-hidden bg-background">
      {/* New Multicolor Animated Gradient Background */}
      <div className="absolute inset-0 -z-20 w-full h-full bg-gradient-to-br from-green-100 via-sky-100 to-amber-100 dark:from-green-900/30 dark:via-sky-900/30 dark:to-amber-900/30 animate-background-pan" />
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-5" />

      {/* Animated Floating Leaves */}
      <Leaf className="absolute top-[5%] -left-4 w-16 h-16 opacity-30" style={{ animationDelay: '0s', animationDuration: '15s' }} />
      <Leaf className="absolute top-[20%] right-[5%] w-8 h-8 opacity-20" style={{ animationDelay: '3s', animationDuration: '12s' }} />
      <Leaf className="absolute bottom-[10%] left-[10%] w-12 h-12 opacity-40" style={{ animationDelay: '5s', animationDuration: '10s' }} />
      <Leaf className="absolute bottom-[5%] -right-2 w-16 h-16 opacity-30" style={{ animationDelay: '8s', animationDuration: '18s' }} />
      <Leaf className="absolute top-[40%] left-[30%] w-10 h-10 opacity-20" style={{ animationDelay: '10s', animationDuration: '20s' }} />
      <Leaf className="absolute top-[60%] right-[35%] w-14 h-14 opacity-30" style={{ animationDelay: '12s', animationDuration: '14s' }} />

      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 pt-24 md:pt-32">
        <Dashboard />
      </main>
    </div>
  );
}
