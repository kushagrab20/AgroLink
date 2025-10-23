
"use client";

import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Rocket, Lightbulb, PlusCircle, ShieldCheck } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ExploreInnovations from './explore-innovations';
import SubmitInnovationForm from './submit-innovation-form';
import { useLanguage } from '@/context/language-context';

export default function InnovationGarden() {
  const { t } = useLanguage();

  return (
    <div className="max-h-[85vh] h-full flex flex-col">
      <DialogHeader className="p-6 border-b border-white/10 sticky top-0 bg-background/80 backdrop-blur-lg z-20">
        <div className="flex items-center gap-4">
          <ShieldCheck className="w-8 h-8 text-accent" />
          <div>
            <DialogTitle className="text-2xl font-headline text-accent">Smart Crop Shield Hub</DialogTitle>
            <DialogDescription>Protecting Every Leaf with the Power of Innovation.</DialogDescription>
          </div>
        </div>
      </DialogHeader>
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="explore" className="h-full flex flex-col">
          <TabsList className="m-6 bg-primary/10">
            <TabsTrigger value="explore" className="gap-2">
              <Lightbulb className="w-4 h-4" />
              Explore Innovations
            </TabsTrigger>
            <TabsTrigger value="submit" className="gap-2">
              <PlusCircle className="w-4 h-4" />
              Farmer’s Creative Corner
            </TabsTrigger>
          </TabsList>
          <TabsContent value="explore" className="flex-1 overflow-y-auto px-6 pb-6 mt-0">
            <ExploreInnovations />
          </TabsContent>
          <TabsContent value="submit" className="flex-1 overflow-y-auto px-6 pb-6 mt-0">
            <SubmitInnovationForm />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
