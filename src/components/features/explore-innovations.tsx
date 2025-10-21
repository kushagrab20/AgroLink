"use client";

import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { innovations } from "@/lib/innovations";
import { Badge } from '../ui/badge';

export default function ExploreInnovations() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {innovations.map((item) => (
                <Card key={item.id} className="bg-card/50 border-primary/20 overflow-hidden flex flex-col animate-sprout-up">
                    <CardHeader className="p-0">
                        <div className="relative w-full h-48">
                            <Image
                                src={item.imageUrl}
                                alt={item.title}
                                layout="fill"
                                objectFit="cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute bottom-4 left-4">
                                <CardTitle className="text-xl font-headline text-white">{item.title}</CardTitle>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-4 flex-grow">
                        <p className="text-sm text-primary/80">{item.description}</p>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex justify-between items-center">
                        <Badge variant="outline" className='text-accent border-accent/50'>{item.category}</Badge>
                        <Button size="sm">Request Trial</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}