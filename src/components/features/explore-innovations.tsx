"use client";

import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { innovations } from "@/lib/innovations";
import { Badge } from '../ui/badge';

export default function ExploreInnovations() {
    return (
      <div className="w-full flex justify-center">
        <Carousel className="w-full max-w-xl" opts={{ loop: true }}>
          <CarouselContent>
            {innovations.map((item) => (
              <CarouselItem key={item.id}>
                <div className="p-1">
                  <Card className="bg-card/50 border-primary/20 overflow-hidden animate-sprout-up">
                    <CardHeader className="p-0">
                      <div className="relative w-full h-64">
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <Badge variant="outline" className='text-accent border-accent/50 mb-2'>{item.category}</Badge>
                      <h3 className="text-2xl font-headline text-primary mb-2">{item.title}</h3>
                      <p className="text-sm text-foreground/80">{item.description}</p>
                    </CardContent>
                    <CardFooter className="p-6 pt-0">
                      <Button className="w-full">Request Trial</Button>
                    </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12" />
        </Carousel>
      </div>
    );
}
