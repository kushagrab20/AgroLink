"use client";

import { useState } from 'react';
import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Rocket, Lightbulb, PlusCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ExploreInnovations from './explore-innovations';
import SubmitInnovationForm from './submit-innovation-form';

export default function InnovationGarden() {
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
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="explore" className="h-full flex flex-col">
          <TabsList className="m-6 bg-primary/10">
            <TabsTrigger value="explore" className="gap-2">
              <Lightbulb className="w-4 h-4" />
              Explore Innovations
            </TabsTrigger>
            <TabsTrigger value="submit" className="gap-2">
              <PlusCircle className="w-4 h-4" />
              Submit Your Innovation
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