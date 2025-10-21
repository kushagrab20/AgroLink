
"use client";

import { useState } from 'react';
import { Bot, Leaf, Droplets, Cloud, Tag, Layers, TestTube, MessageSquare, X } from 'lucide-react';
import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import CropDoctor from './crop-doctor';
import FertilizerCalculator from './fertilizer-calculator';
import WeatherForecast from './weather-forecast';
import MandiPrices from './mandi-prices';
import SoilHealthGuide from './soil-health-guide';
import WaterUseAdvisor from './water-use-advisor';
import ChatAssistant from './chat-assistant';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { useLanguage } from '@/context/language-context';

export default function AiAgroAssistant() {
  const { t } = useLanguage();
  const [activeFeature, setActiveFeature] = useState('chat-assistant');
  const [isNewsVisible, setIsNewsVisible] = useState(true);
  
  const features = [
    { id: 'chat-assistant', title: t.aiAssistant.featureChatAssistant, icon: <MessageSquare className="w-5 h-5" />, component: <ChatAssistant /> },
    { id: 'crop-doctor', title: t.aiAssistant.featureCropDoctor, icon: <Leaf className="w-5 h-5" />, component: <CropDoctor /> },
    { id: 'fertilizer-calculator', title: t.aiAssistant.featureFertilizerCalculator, icon: <TestTube className="w-5 h-5" />, component: <FertilizerCalculator /> },
    { id: 'weather-forecast', title: t.aiAssistant.featureWeatherForecast, icon: <Cloud className="w-5 h-5" />, component: <WeatherForecast /> },
    { id: 'mandi-prices', title: t.aiAssistant.featureMandiPrices, icon: <Tag className="w-5 h-5" />, component: <MandiPrices /> },
    { id: 'soil-health', title: t.aiAssistant.featureSoilHealth, icon: <Layers className="w-5 h-5" />, component: <SoilHealthGuide /> },
    { id: 'water-advisor', title: t.aiAssistant.featureWaterAdvisor, icon: <Droplets className="w-5 h-5" />, component: <WaterUseAdvisor /> },
  ];

  const ActiveComponent = features.find(f => f.id === activeFeature)?.component || null;
  const activeTitle = features.find(f => f.id === activeFeature)?.title;

  return (
    <div className="max-h-[85vh] h-full flex flex-col">
      <DialogHeader className="p-6 border-b sticky top-0 bg-background/80 backdrop-blur-lg z-20">
        <div className="flex items-center gap-4">
          <Bot className="w-8 h-8 text-primary" />
          <div>
            <DialogTitle className="text-2xl font-headline text-primary">{t.aiAssistant.dialogTitle}</DialogTitle>
            <DialogDescription>{t.aiAssistant.dialogDescription} {activeTitle}</DialogDescription>
          </div>
        </div>
      </DialogHeader>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/3 xl:w-1/4 p-4 border-r bg-muted/30">
            <div className="space-y-2 w-full text-center">
                {features.map((feature) => (
                <Button
                    key={feature.id}
                    onClick={() => setActiveFeature(feature.id)}
                    variant={activeFeature === feature.id ? 'secondary' : 'ghost'}
                    className={cn(
                        "w-full justify-start gap-3 transition-all duration-200",
                        activeFeature === feature.id
                            ? 'text-primary-foreground bg-primary/90'
                            : 'hover:bg-muted'
                    )}
                >
                    {feature.icon}
                    <span className="font-medium text-sm">{feature.title}</span>
                </Button>
                ))}
            </div>
        </div>
        
        <div className="w-2/3 xl:w-3/4 flex-1 overflow-y-auto relative">
          <div className="p-1 md:p-2 h-full">
            {ActiveComponent}
          </div>
        </div>
      </div>
    </div>
  );
}
