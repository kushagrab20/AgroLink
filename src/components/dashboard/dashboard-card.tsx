"use client";

import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';
import { Card, CardHeader, CardTitle as CardTitleComponent, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type DashboardCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
  className?: string;
};

export default function DashboardCard({ title, description, icon, children, className }: DashboardCardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card
          className={cn(
            "group bg-card/50 border-primary/20 hover:border-primary hover:bg-card/80 transition-all duration-300 cursor-pointer backdrop-blur-sm overflow-hidden transform hover:-translate-y-2 h-full",
            className
          )}
        >
          <CardHeader className="flex flex-row items-center gap-6 p-6">
            <div className="text-primary group-hover:text-accent transition-colors duration-300">
              {icon}
            </div>
            <div>
              <CardTitleComponent className="font-headline text-2xl text-foreground group-hover:text-primary transition-colors duration-300">{title}</CardTitleComponent>
              <CardDescription className="text-primary/70 mt-1">{description}</CardDescription>
            </div>
          </CardHeader>
        </Card>
      </DialogTrigger>
      <DialogContent className="bg-background/80 border-accent text-foreground p-0 max-w-4xl w-[95vw] data-[state=open]:animate-sprout-up backdrop-blur-xl rounded-lg">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}
