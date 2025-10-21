"use client";

import { useState, useTransition, useEffect } from 'react';
import { Tag, LineChart, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getMandiPriceAction } from '@/app/actions';
import type { MandiPriceOutput } from '@/ai/flows/mandi-prices';
import { cn } from '@/lib/utils';

const cropOptions = ["Wheat", "Rice", "Tomato", "Onion", "Potato", "Sugarcane", "Cotton"];

const trendIcons: { [key: string]: React.ReactNode } = {
  up: <ArrowUp className="w-8 h-8 text-green-500" />,
  down: <ArrowDown className="w-8 h-8 text-red-500" />,
  stable: <Minus className="w-8 h-8 text-gray-500" />,
};

export default function MandiPrices() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<MandiPriceOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<string>("");

  const handleFetchPrice = (crop: string) => {
    if (!crop) {
      setError("Please select a crop.");
      return;
    }
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('cropName', crop);

    startTransition(async () => {
      const response = await getMandiPriceAction(formData);
      if (response.error) {
        setError(response.error);
      } else if (response.data) {
        setResult(response.data);
      }
    });
  };

  useEffect(() => {
    if (selectedCrop) {
      handleFetchPrice(selectedCrop);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCrop]);
  
  // Auto-refresh price every 30 seconds
  useEffect(() => {
    if (selectedCrop) {
      const interval = setInterval(() => {
        handleFetchPrice(selectedCrop)
      }, 30000);
      return () => clearInterval(interval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCrop]);

  return (
    <div className="space-y-6 h-full p-4">
      <Card className="bg-transparent border-0 shadow-none h-full flex flex-col">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="font-headline text-lg flex items-center gap-2">
            <Tag className="w-6 h-6 text-primary" />
            Nearby Mandi Prices
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 flex-grow flex flex-col">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="crop-select">Select a Crop</Label>
               <Select onValueChange={setSelectedCrop} value={selectedCrop}>
                <SelectTrigger id="crop-select" className="bg-background/50 border-primary/30 focus:border-accent">
                  <SelectValue placeholder="Choose a crop..." />
                </SelectTrigger>
                <SelectContent>
                  {cropOptions.map(crop => (
                    <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex-grow space-y-4 mt-6 flex flex-col justify-center items-center">
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {isPending && !result && (
              <div className="flex flex-col items-center justify-center h-full gap-4 text-primary animate-pulse">
                <LineChart className="w-16 h-16 text-accent" />
                <p className="font-headline text-lg">Fetching latest prices...</p>
              </div>
            )}

            {result && (
              <Card className={cn(
                  "w-full max-w-md bg-card/50 border-primary/10 animate-sprout-up transition-all duration-500",
                  result.trend === 'up' && 'border-green-500/30',
                  result.trend === 'down' && 'border-red-500/30',
              )}>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-headline text-primary">{selectedCrop}</CardTitle>
                  <p className="text-sm text-muted-foreground">Live Mandi Price</p>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <div className={cn("flex items-center gap-2 transition-transform duration-300", isPending ? "scale-95 opacity-50" : "scale-100 opacity-100")}>
                        {trendIcons[result.trend]}
                        <p className="text-5xl font-bold text-accent">{result.price.split(' ')[0]}</p>
                    </div>
                    <p className="text-lg text-muted-foreground">/ quintal</p>
                    {isPending && <p className="text-xs text-accent animate-pulse">updating...</p>}
                </CardContent>
              </Card>
            )}

            {!result && !isPending && !error && (
              <div className="flex flex-col items-center justify-center h-full gap-4 text-primary/50 text-center p-8">
                <Tag className="w-20 h-20" />
                <p className="font-headline text-lg">Select a crop to see its live price.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
