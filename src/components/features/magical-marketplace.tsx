"use client";

import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Store, ShoppingCart, CirclePlus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MarketView from './market-view';
import SellProduceForm from './sell-produce-form';

export default function MagicalMarketplace() {
  return (
    <div className="max-h-[85vh] h-full flex flex-col">
      <DialogHeader className="p-6 border-b border-white/10 sticky top-0 bg-background/80 backdrop-blur-lg z-20">
        <div className="flex items-center gap-4">
          <Store className="w-8 h-8 text-accent" />
          <div>
            <DialogTitle className="text-2xl font-headline text-accent">Magical Marketplace</DialogTitle>
            <DialogDescription>Your portal to sell produce and track market trends.</DialogDescription>
          </div>
        </div>
      </DialogHeader>
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="market" className="h-full flex flex-col">
          <TabsList className="m-6 bg-primary/10">
            <TabsTrigger value="market" className="gap-2">
              <ShoppingCart className="w-4 h-4" />
              Market Prices
            </TabsTrigger>
            <TabsTrigger value="sell" className="gap-2">
              <CirclePlus className="w-4 h-4" />
              Sell Your Produce
            </TabsTrigger>
          </TabsList>
          <TabsContent value="market" className="flex-1 overflow-y-auto px-6 pb-6 mt-0">
            <MarketView />
          </TabsContent>
          <TabsContent value="sell" className="flex-1 overflow-y-auto px-6 pb-6 mt-0">
            <SellProduceForm />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
