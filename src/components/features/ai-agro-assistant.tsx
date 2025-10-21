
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
  const [activeFeature, setActiveFeature] = useState('crop-doctor');
  const [isNewsVisible, setIsNewsVisible] = useState(true);
  
  const features = [
    { id: 'crop-doctor', title: t.aiAssistant.featureCropDoctor, icon: <Leaf className="w-6 h-6" />, component: <CropDoctor /> },
    { id: 'fertilizer-calculator', title: t.aiAssistant.featureFertilizerCalculator, icon: <TestTube className="w-6 h-6" />, component: <FertilizerCalculator /> },
    { id: 'weather-forecast', title: t.aiAssistant.featureWeatherForecast, icon: <Cloud className="w-6 h-6" />, component: <WeatherForecast /> },
    { id: 'mandi-prices', title: t.aiAssistant.featureMandiPrices, icon: <Tag className="w-6 h-6" />, component: <MandiPrices /> },
    { id: 'soil-health', title: t.aiAssistant.featureSoilHealth, icon: <Layers className="w-6 h-6" />, component: <SoilHealthGuide /> },
    { id: 'water-advisor', title: t.aiAssistant.featureWaterAdvisor, icon: <Droplets className="w-6 h-6" />, component: <WaterUseAdvisor /> },
    { id: 'chat-assistant', title: t.aiAssistant.featureChatAssistant, icon: <MessageSquare className="w-6 h-6" />, component: <ChatAssistant /> },
  ];

  const ActiveComponent = features.find(f => f.id === activeFeature)?.component || null;
  const activeTitle = features.find(f => f.id === activeFeature)?.title;

  return (
    <div className="max-h-[85vh] h-full flex flex-col">
      <DialogHeader className="p-6 border-b border-white/10 sticky top-0 bg-background/80 backdrop-blur-lg z-20">
        <div className="flex items-center gap-4">
          <Bot className="w-8 h-8 text-accent" />
          <div>
            <DialogTitle className="text-2xl font-headline text-accent">{t.aiAssistant.dialogTitle}</DialogTitle>
            <DialogDescription>{t.aiAssistant.dialogDescription} {activeTitle}</DialogDescription>
          </div>
        </div>
      </DialogHeader>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar with Orb and Bubbles */}
        <div className="w-1/3 xl:w-1/4 p-6 flex flex-col items-center justify-center border-r border-white/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/5 to-primary/5 opacity-50 z-0"></div>
            <div className="relative z-10 flex flex-col items-center justify-center">
                <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center mb-8">
                    <div className="absolute inset-0 bg-accent/30 rounded-full animate-ping"></div>
                    <div className="absolute inset-2 bg-accent/50 rounded-full animate-pulse"></div>
                    <div className="relative bg-background rounded-full w-24 h-24 md:w-32 md:h-32 flex items-center justify-center shadow-2xl shadow-accent/20">
                        <Bot className="w-12 h-12 md:w-16 md:h-16 text-accent animate-glow" />
                    </div>
                </div>

                <div className="space-y-3 w-full max-w-xs text-center">
                    {features.map((feature) => (
                    <Button
                        key={feature.id}
                        onClick={() => setActiveFeature(feature.id)}
                        variant={activeFeature === feature.id ? 'default' : 'ghost'}
                        className={cn(
                            "w-full justify-start gap-3 transition-all duration-300 transform hover:scale-105",
                            activeFeature === feature.id
                                ? 'bg-accent/80 text-accent-foreground shadow-lg shadow-accent/20'
                                : 'bg-primary/10 hover:bg-primary/20 text-primary-foreground/80'
                        )}
                    >
                        {feature.icon}
                        <span className="font-medium">{feature.title}</span>
                    </Button>
                    ))}
                </div>
            </div>
        </div>
        
        {/* Main Content Area */}
        <div className="w-2/3 xl:w-3/4 flex-1 overflow-y-auto relative">
          <div className="p-1 md:p-2 h-full">
            {ActiveComponent}
          </div>
           {isNewsVisible && (
            <div className="absolute bottom-4 right-4 w-full max-w-sm p-4 bg-background/80 backdrop-blur-md rounded-lg border border-primary/20 shadow-lg animate-sprout-up">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-headline text-primary font-semibold">{t.aiAssistant.newsBoardTitle}</h4>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsNewsVisible(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-sm text-foreground/80">
                {t.aiAssistant.newsBoardContent}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

    