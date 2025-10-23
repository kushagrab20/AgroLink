
"use client";

import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cropShieldInnovations } from "@/lib/crop-shields";
import { Badge } from '../ui/badge';
import { Heart, Award, Sun, Wind, Waves, Mic } from 'lucide-react';
import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';

const EcoSonicDefender = cropShieldInnovations[0];
const otherInnovations = cropShieldInnovations.slice(1);

export default function ExploreInnovations() {
  const [votes, setVotes] = useState<Record<string, number>>({
    'eco-sonic': 125,
    'aqua-guard': 88,
    'solar-mist': 102,
    'bio-light': 75,
  });

  const handleVote = (id: string) => {
    setVotes(prev => ({...prev, [id]: (prev[id] || 0) + 1}));
  };

  const topInnovationId = useMemo(() => {
    return Object.entries(votes).reduce((top, current) => current[1] > top[1] ? current : top, ["", 0])[0];
  }, [votes]);

  return (
      <div className="w-full space-y-8">
        {/* Main Highlight: Eco-Sonic Crop Defender */}
        <Card className="bg-gradient-to-br from-green-900/40 to-green-800/20 border-2 border-primary/50 overflow-hidden shadow-2xl shadow-primary/10">
          <div className="grid md:grid-cols-2">
            <div className="p-6 md:p-8 flex flex-col justify-center">
              {topInnovationId === EcoSonicDefender.id && (
                  <Badge variant="secondary" className="bg-yellow-400/20 text-yellow-300 border-yellow-500/50 w-fit mb-2 animate-pulse">
                      <Award className="w-4 h-4 mr-2" /> Top Innovation of the Month
                  </Badge>
              )}
              <h2 className="text-3xl font-headline text-green-300 mb-2 flex items-center gap-2">
                <EcoSonicDefender.Icon className="w-8 h-8"/> {EcoSonicDefender.title}
              </h2>
              <p className="text-green-100/80 mb-4">{EcoSonicDefender.description}</p>
               <div className="flex items-center gap-4 text-sm text-green-200/70 mb-6">
                    <span className="flex items-center gap-1.5"><Sun className="w-4 h-4 text-yellow-400"/>Solar-Powered</span>
                    <span className="flex items-center gap-1.5"><Wind className="w-4 h-4 text-sky-300"/>Repels Pests</span>
               </div>
               <div className="flex items-center gap-4">
                <Button onClick={() => handleVote(EcoSonicDefender.id)} size="lg" className="bg-white/10 border-2 border-white/20 text-white hover:bg-white/20">
                    <Heart className="w-5 h-5 mr-2 fill-pink-500 text-pink-500"/>
                    Vote ({votes[EcoSonicDefender.id]})
                </Button>
                <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse"></span>Active</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>Low Battery</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-400"></span>Night Mode</span>
                </div>
               </div>
            </div>
             <div className="relative min-h-[250px] md:min-h-0">
                <Image src={EcoSonicDefender.imageUrl} alt={EcoSonicDefender.title} fill className="object-cover"/>
                <div className="absolute inset-0 bg-green-950/20"></div>
                {/* Green Ripple Animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 bg-primary/50 rounded-full animate-ping opacity-30"></div>
                </div>
            </div>
          </div>
        </Card>

        {/* Other Innovations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherInnovations.map((item) => (
                <Card key={item.id} className="group bg-card/50 border-primary/20 overflow-hidden flex flex-col hover:border-primary hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300">
                    <CardHeader className="p-0 relative">
                        <div className="w-full h-40 relative">
                            <Image src={item.imageUrl} alt={item.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            {topInnovationId === item.id && (
                                <Badge variant="secondary" className="absolute top-2 left-2 bg-yellow-400/20 text-yellow-300 border-yellow-500/50 animate-pulse">
                                    <Award className="w-3 h-3 mr-1" /> Top Voted
                                </Badge>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="p-4 flex-grow">
                        <h3 className="font-headline text-lg text-primary mb-1 flex items-center gap-2"><item.Icon className="w-4 h-4"/>{item.title}</h3>
                        <p className="text-sm text-foreground/80">{item.description}</p>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                        <Button onClick={() => handleVote(item.id)} variant="outline" className="w-full border-primary/30 hover:bg-primary/10">
                            <Heart className={cn("w-4 h-4 mr-2", votes[item.id] > 0 && "fill-pink-500 text-pink-500")}/> Vote ({votes[item.id]})
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    );
}
