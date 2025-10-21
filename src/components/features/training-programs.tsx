"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { trainingPrograms } from "@/lib/training";
import { Badge } from "@/components/ui/badge";
import { Calendar, CircleDollarSign, Monitor, Users } from "lucide-react";

export default function TrainingPrograms() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trainingPrograms.map((program) => (
                <Card key={program.id} className="bg-card/50 border-primary/20 overflow-hidden flex flex-col animate-sprout-up">
                    <CardHeader>
                        <CardTitle className="text-xl font-headline text-accent">{program.title}</CardTitle>
                        <CardDescription className="text-sm text-accent/80">{program.provider}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <p className="text-sm text-foreground/90">{program.description}</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/> {program.duration}</span>
                            <span className="flex items-center gap-1">
                                {program.format === "Online" ? <Monitor className="w-3 h-3"/> : <Users className="w-3 h-3"/>}
                                {program.format}
                            </span>
                            <span className="flex items-center gap-1"><CircleDollarSign className="w-3 h-3"/> {program.cost}</span>
                        </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex justify-end">
                        <Button variant="outline" className="border-accent/50 text-accent hover:bg-accent hover:text-accent-foreground">Enroll Now</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
