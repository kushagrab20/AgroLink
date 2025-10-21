"use client";

import DashboardCard from './dashboard-card';
import AiAgroAssistant from '../features/ai-agro-assistant';
import UberForFarming from '../features/uber-for-farming';
import { Landmark, Tractor, Rocket, Users, Store, User, Bot, Network } from 'lucide-react';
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
      title: t.aiAssistant.title,
      description: t.aiAssistant.description,
      icon: <Bot className="w-8 h-8" />,
      content: <AiAgroAssistant />,
    },
    {
      title: t.governmentHelp.title,
      description: t.governmentHelp.description,
      icon: <Network className="w-8 h-8" />,
      content: <GovernmentNetwork />,
    },
    {
      title: t.rentServices.title,
      description: t.rentServices.description,
      icon: <Tractor className="w-8 h-8" />,
      content: <UberForFarming />,
    },
    {
      title: t.newIdeas.title,
      description: t.newIdeas.description,
      icon: <Rocket className="w-8 h-8" />,
      content: <InnovationGarden />,
    },
    {
      title: t.trainingJobs.title,
      description: t.trainingJobs.description,
      icon: <Users className="w-8 h-8" />,
      content: <TrainingAndJobs />,
    },
    {
      title: t.marketplace.title,
      description: t.marketplace.description,
      icon: <Store className="w-8 h-8" />,
      content: <MagicalMarketplace />,
    },
    {
      title: t.myProfile.title,
      description: t.myProfile.description,
      icon: <User className="w-8 h-8" />,
      content: <ProfileDashboard />,
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto mt-12 md:mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-center mb-12">
        <div className="lg:col-span-2 text-center lg:text-left animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
                {t.welcome.title}
            </h2>
            <p className="text-lg text-muted-foreground mt-2">{t.welcome.description}</p>
        </div>
        <div className="lg:col-span-1 row-start-1 lg:row-start-auto">
            <CharacterAnimation />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div key={feature.title} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
            <DashboardCard {...feature}>
              {feature.content}
            </DashboardCard>
          </div>
        ))}
      </div>
    </div>
  );
}
