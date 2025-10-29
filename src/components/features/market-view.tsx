
"use client";

import { useState, useEffect, useCallback } from 'react';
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

// Function to generate some initial placeholder prices
const getInitialPrices = (): Record<string, PriceData> => {
    const initial: Record<string, PriceData> = {};
    produceData.forEach((produce, index) => {
        initial[produce.name] = {
            cropName: produce.name,
            price: `₹${(2000 + index * 150).toLocaleString('en-IN')}`, // Example initial price
            trend: 'stable'
        };
    });
    return initial;
};

const PriceCard = ({ item, isLive }: { item: PriceData, isLive: boolean }) => (
    <Card key={item.cropName} className={cn(
        "bg-card/50 border-primary/10 transition-all duration-500",
        isLive && item.trend === 'up' && 'border-green-500/30 shadow-green-500/10 shadow-md',
        isLive && item.trend === 'down' && 'border-red-500/30 shadow-red-500/10 shadow-md',
        !isLive && 'opacity-60'
    )}>
        <CardHeader>
            <CardTitle className="text-lg font-headline text-primary flex items-center gap-2">
                <Tag className='w-4 h-4' />
                {item.cropName}
            </CardTitle>
            <CardDescription className="text-xs">
                {isLive ? "Live Mandi Price" : "Loading live price..."}
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className={cn("flex items-center gap-3 transition-all duration-300", !isLive && "animate-pulse")}>
                {isLive ? trendIcons[item.trend] : <Minus className="w-5 h-5 text-gray-500"/>}
                <p className="text-2xl font-bold text-accent">{item.price}</p>
            </div>
            <p className="text-xs text-muted-foreground mt-1">per quintal</p>
        </CardContent>
    </Card>
);

export default function MarketView() {
    // Start with initial placeholder data so the UI is never empty
    const [prices, setPrices] = useState<Record<string, PriceData>>(getInitialPrices);
    const [isLive, setIsLive] = useState(false);

    const fetchAllPrices = useCallback(async () => {
        const res = await getMandiPriceAction();

        if (res.data && res.data.prices) {
            const pricesMap = res.data.prices.reduce((acc: Record<string, PriceData>, priceData: PriceData) => {
                acc[priceData.cropName] = priceData;
                return acc;
            }, {});
            setPrices(pricesMap);
            setIsLive(true); // Mark data as live
        }
    }, []);

    useEffect(() => {
        // Fetch live prices on mount and then set an interval
        fetchAllPrices();
        const interval = setInterval(fetchAllPrices, 30000); // Auto-refresh every 30 seconds
        return () => clearInterval(interval);
    }, [fetchAllPrices]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {produceData.map((produce) => {
                const priceData = prices[produce.name];
                return <PriceCard key={produce.id} item={priceData} isLive={isLive} />;
            })}
        </div>
    );
}
