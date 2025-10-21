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
            "group bg-card border hover:border-primary/80 transition-all duration-300 cursor-pointer overflow-hidden transform hover:-translate-y-1 h-full shadow-sm hover:shadow-lg hover:shadow-primary/10",
            "data-[state=open]:border-primary",
            className
          )}
        >
          <CardHeader className="relative flex flex-row items-center gap-4 p-5">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary transition-colors duration-300">
              {icon}
            </div>
            <div>
              <CardTitleComponent className="font-headline text-lg text-foreground/90 group-hover:text-primary transition-colors duration-300">{title}</CardTitleComponent>
              <CardDescription className="text-muted-foreground mt-1 text-sm">{description}</CardDescription>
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
