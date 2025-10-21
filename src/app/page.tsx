import Header from '@/components/layout/header';
import Dashboard from '@/components/dashboard/dashboard';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen text-foreground">
      <main className="relative z-10 flex-1 flex flex-col items-center p-4 md:p-8">
        <Header />
        <Dashboard />
      </main>
    </div>
  );
}
