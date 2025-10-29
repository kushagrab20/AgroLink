
"use client";

import { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown, Minus, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getMandiPriceAction } from '@/app/actions';
import { cn } from '@/lib/utils';
import { produceData } from '@/lib/produce';
import { Skeleton } from '../ui/skeleton';

const trendIcons: { [key: string]: React.ReactNode } = {
  up: <ArrowUp className="w-5 h-5 text-green-500" />,
  down: <ArrowDown className="w-5 h-5 text-red-500" />,
  stable: <Minus className="w-5 h-5 text-gray-500" />,
};

type PriceData = {
    cropName: string;
    price: string;
    trend: 'up' | 'down' | 'stable';
};

const PriceCard = ({ item }: { item: PriceData }) => (
    <Card key={item.cropName} className={cn(
        "bg-card/50 border-primary/10 transition-all duration-300 animate-sprout-up",
        item.trend === 'up' && 'border-green-500/30',
        item.trend === 'down' && 'border-red-500/30',
    )}>
        <CardHeader>
            <CardTitle className="text-lg font-headline text-primary flex items-center gap-2"><Tag className='w-4 h-4' />{item.cropName}</CardTitle>
            <CardDescription className="text-xs">Live Mandi Price</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center gap-3">
                {trendIcons[item.trend]}
                <p className="text-2xl font-bold text-accent">{item.price}</p>
            </div>
            <p className="text-xs text-muted-foreground mt-1">per quintal</p>
        </CardContent>
    </Card>
);

const PriceCardSkeleton = () => (
    <Card className="bg-card/50 border-primary/10 animate-pulse">
        <CardHeader>
            <Skeleton className="h-5 w-24 rounded-md" />
            <Skeleton className="h-4 w-32 rounded-md mt-1" />
        </CardHeader>
        <CardContent>
            <Skeleton className="h-8 w-28 rounded-md" />
            <Skeleton className="h-4 w-20 rounded-md mt-2" />
        </CardContent>
    </Card>
);

export default function MarketView() {
    const [prices, setPrices] = useState<Record<string, PriceData>>({});
    const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

    const fetchPrice = async (cropName: string) => {
        setLoadingStates(prev => ({ ...prev, [cropName]: true }));
        
        const formData = new FormData();
        formData.append('cropName', cropName);
        const res = await getMandiPriceAction(formData);

        if (res.data) {
            setPrices(prev => ({
                ...prev,
                [cropName]: {
                    cropName: cropName,
                    price: res.data.price,
                    trend: res.data.trend,
                }
            }));
        }
        
        setLoadingStates(prev => ({ ...prev, [cropName]: false }));
    };

    const fetchAllPrices = () => {
        produceData.forEach(p => fetchPrice(p.name));
    };

    useEffect(() => {
        fetchAllPrices();
        const interval = setInterval(fetchAllPrices, 30000); // Auto-refresh every 30 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {produceData.map((produce) => {
                const priceData = prices[produce.name];
                const isLoading = loadingStates[produce.name] !== false; // Consider loading if not explicitly false

                if (priceData && !isLoading) {
                    return <PriceCard key={produce.id} item={priceData} />;
                }
                return <PriceCardSkeleton key={produce.id} />;
            })}
        </div>
    );
}
