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
      title: "Government Support",
      description: "Access loans and rent subsidized equipment.",
      icon: <Landmark className="w-8 h-8" />,
      content: <GovernmentSupport />,
      delay: '0.1s',
    },
    {
      title: "Uber for Farming",
      description: "Book farming services from local groups on-demand.",
      icon: <Tractor className="w-8 h-8" />,
      content: <UberForFarming />,
      delay: '0.2s',
    },
    {
      title: "Innovation Garden",
      description: "Explore and request trials for the latest agri-tech.",
      icon: <Rocket className="w-8 h-8" />,
      content: <InnovationGarden />,
      delay: '0.3s',
    },
    {
      title: "Training & Jobs",
      description: "Find skilled workers or join training programs.",
      icon: <Users className="w-8 h-8" />,
      content: <TrainingAndJobs />,
      delay: '0.4s',
    },
    {
      title: "Magical Marketplace",
      description: "Sell your crops to the highest bidder.",
      icon: <Store className="w-8 h-8" />,
      content: <MagicalMarketplace />,
      delay: '0.5s',
    },
    {
      title: "My Profile",
      description: "Manage your farm, history, and achievements.",
      icon: <User className="w-8 h-8" />,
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
            title="AI Agro Assistant"
            description="Your personal AI helper, KrishiBot, for smart farming decisions."
            icon={<Bot className="w-10 h-10" />}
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
