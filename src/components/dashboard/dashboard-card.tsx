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
            "group bg-gradient-to-br from-background/50 to-background/20 border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 cursor-pointer backdrop-blur-sm overflow-hidden transform hover:-translate-y-2 h-full shadow-lg hover:shadow-primary/20",
            "data-[state=open]:border-primary/70",
            className
          )}
        >
          <div className="absolute inset-0 bg-grid-pattern opacity-5 group-hover:opacity-10 transition-opacity duration-300"></div>
          <div className="absolute -bottom-10 -right-10 w-32 h-32 text-primary/10 group-hover:text-accent/20 group-hover:scale-125 transition-transform duration-500 ease-out">
            {icon}
          </div>

          <CardHeader className="relative flex flex-row items-center gap-6 p-6">
            <div className="w-20 h-20 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:text-accent group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors duration-300">
              {icon}
            </div>
            <div>
              <CardTitleComponent className="font-headline text-2xl text-foreground/90 group-hover:text-primary transition-colors duration-300">{title}</CardTitleComponent>
              <CardDescription className="text-muted-foreground mt-1">{description}</CardDescription>
            </div>
          </CardHeader>
        </Card>
      </DialogTrigger>
      <DialogContent className="bg-background/80 border-accent/50 text-foreground p-0 max-w-4xl w-[95vw] data-[state=open]:animate-sprout-up backdrop-blur-xl rounded-lg shadow-2xl shadow-accent/10">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}
