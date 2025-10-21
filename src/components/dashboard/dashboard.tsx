"use client";

import DashboardCard from './dashboard-card';
import AiAgroAssistant from '../features/ai-agro-assistant';
import UberForFarming from '../features/uber-for-farming';
import { Tractor, Rocket, Users, Store, User, Bot, Network } from 'lucide-react';
import InnovationGarden from '../features/innovation-garden';
import TrainingAndJobs from '../features/training-and-jobs';
import MagicalMarketplace from '../features/magical-marketplace';
import ProfileDashboard from '../features/profile-dashboard';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import GovernmentNetwork from '../features/government-network';
import CharacterAnimation from './character-animation';

export default function Dashboard() {
  const { language } = useLanguage();
  const t = translations[language];

  const features = [
    {
      title: t.governmentHelp.title,
      description: t.governmentHelp.description,
      icon: <Network className="w-8 h-8" />,
      content: <GovernmentNetwork />,
      className: "md:col-span-1",
    },
    {
      title: t.rentServices.title,
      description: t.rentServices.description,
      icon: <Tractor className="w-8 h-8" />,
      content: <UberForFarming />,
      className: "md:col-span-1",
    },
    {
      title: t.newIdeas.title,
      description: t.newIdeas.description,
      icon: <Rocket className="w-8 h-8" />,
      content: <InnovationGarden />,
       className: "md:col-span-1",
    },
    {
      title: t.trainingJobs.title,
      description: t.trainingJobs.description,
      icon: <Users className="w-8 h-8" />,
      content: <TrainingAndJobs />,
       className: "md:col-span-1",
    },
    {
      title: t.marketplace.title,
      description: t.marketplace.description,
      icon: <Store className="w-8 h-8" />,
      content: <MagicalMarketplace />,
      className: "md:col-span-2",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-headline font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary via-green-400 to-accent animate-glow">
            {t.welcome.title}
        </h2>
        <p className="text-lg text-muted-foreground mt-2">{t.welcome.description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="md:col-span-2 lg:col-span-3 animate-fade-in">
             <AiAgroAssistant />
        </div>
        {features.map((feature, index) => (
          <div key={feature.title} className={cn("animate-fade-in", feature.className)} style={{ animationDelay: `${(index + 1) * 100}ms` }}>
            <DashboardCard {...feature}>
              {feature.content}
            </DashboardCard>
          </div>
        ))}
      </div>
    </div>
  );
}
