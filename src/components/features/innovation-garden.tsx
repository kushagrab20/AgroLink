import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Rocket, Lightbulb, PlusCircle } from 'lucide-react';
import SupportCard from './support-card';
import ExploreInnovations from './explore-innovations';
import SubmitInnovationForm from './submit-innovation-form';

export default function InnovationGarden() {
    const innovationFeatures = [
        {
            title: "Explore Innovations",
            description: "Discover the latest in agri-tech and techniques.",
            icon: <Lightbulb className="w-12 h-12" />,
            content: <ExploreInnovations />,
        },
        {
            title: "Submit Your Innovation",
            description: "Have a great idea? Submit it for review and support.",
            icon: <PlusCircle className="w-12 h-12" />,
            content: <SubmitInnovationForm />,
        },
    ];

  return (
    <div className="max-h-[85vh] h-full flex flex-col">
      <DialogHeader className="p-6 border-b border-white/10 sticky top-0 bg-background/80 backdrop-blur-lg z-20">
        <div className="flex items-center gap-4">
          <Rocket className="w-8 h-8 text-accent" />
          <div>
            <DialogTitle className="text-2xl font-headline text-accent">Innovation Garden</DialogTitle>
            <DialogDescription>Cultivating the future of farming, one idea at a time.</DialogDescription>
          </div>
        </div>
      </DialogHeader>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {innovationFeatures.map((feature, index) => (
                <SupportCard
                    key={index}
                    title={feature.title}
                    description={feature.description}
                    icon={feature.icon}
                >
                    {feature.content}
                </SupportCard>
            ))}
        </div>
      </div>
    </div>
  );
}
