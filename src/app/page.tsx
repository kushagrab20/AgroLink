import Header from '@/components/layout/header';
import Dashboard from '@/components/dashboard/dashboard';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <Dashboard />
      </main>
    </div>
  );
}
