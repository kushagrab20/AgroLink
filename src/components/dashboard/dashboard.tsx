import DashboardCard from './dashboard-card';
import AiAgroAssistant from '../features/ai-agro-assistant';
import GovernmentSupport from '../features/government-support';
import UberForFarming from '../features/uber-for-farming';
import { Landmark, Tractor, Rocket, Users, Store, User, Bot } from 'lucide-react';
import InnovationGarden from '../features/innovation-garden';
import TrainingAndJobs from '../features/training-and-jobs';
import MagicalMarketplace from '../features/magical-marketplace';
import ProfileDashboard from '../features/profile-dashboard';

export default function Dashboard() {
  const features = [
    {
      title: "Government Help",
      description: "Get loans & rent tools.",
      icon: <Landmark className="w-10 h-10" />,
      content: <GovernmentSupport />,
      delay: '0.1s',
    },
    {
      title: "Rent Tractors & Services",
      description: "Book services for your farm.",
      icon: <Tractor className="w-10 h-10" />,
      content: <UberForFarming />,
      delay: '0.2s',
    },
    {
      title: "New Farming Ideas",
      description: "See the latest in farming tech.",
      icon: <Rocket className="w-10 h-10" />,
      content: <InnovationGarden />,
      delay: '0.3s',
    },
    {
      title: "Training & Jobs",
      description: "Find work or learn new skills.",
      icon: <Users className="w-10 h-10" />,
      content: <TrainingAndJobs />,
      delay: '0.4s',
    },
    {
      title: "Marketplace",
      description: "Sell your crops directly.",
      icon: <Store className="w-10 h-10" />,
      content: <MagicalMarketplace />,
      delay: '0.5s',
    },
    {
      title: "My Profile",
      description: "See your farm details.",
      icon: <User className="w-10 h-10" />,
      content: <ProfileDashboard />,
      delay: '0.6s',
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto mt-28 md:mt-24">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-green-300 to-accent animate-glow">Welcome to your Farmverse</h2>
        <p className="text-lg text-foreground/80 mt-2">Everything you need, sprouting at your fingertips.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="md:col-span-2 lg:col-span-3 animate-float" style={{ animationDelay: '0s' }}>
          <DashboardCard
            title="AI Farming Assistant"
            description="Your personal helper for smart farming."
            icon={<Bot className="w-12 h-12" />}
            className="border-accent/50 bg-gradient-to-br from-accent/10 to-transparent hover:shadow-accent/20"
          >
            <AiAgroAssistant />
          </DashboardCard>
        </div>
        {features.map((feature, index) => (
          <div key={feature.title} className="animate-fade-in" style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
            <DashboardCard {...feature}>
              {feature.content}
            </DashboardCard>
          </div>
        ))}
      </div>
    </div>
  );
}
