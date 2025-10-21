"use client";

import { DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tractor, Percent, CalendarDays, CircleDollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const equipmentData = {
    tractor: { rent: 1200, subsidy: 40 },
    harvester: { rent: 2500, subsidy: 35 },
    drone: { rent: 800, subsidy: 50 },
};

export default function EquipmentRentHub() {
    return (
         <>
            <DialogHeader className="p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                    <Tractor className="w-8 h-8 text-accent" />
                    <div>
                        <DialogTitle className="text-2xl font-headline text-accent">Equipment Rent Hub</DialogTitle>
                        <DialogDescription>Select equipment to see rent price, duration, and government subsidy.</DialogDescription>
                    </div>
                </div>
            </DialogHeader>
            <div className="p-6">
                <Card className="bg-card/50 border-primary/20">
                    <CardContent className="space-y-6 pt-6">
                        <div className="space-y-2">
                            <label htmlFor="equipment">Select Equipment</label>
                            <Select>
                                <SelectTrigger id="equipment" className="bg-background/50 border-primary/30">
                                    <SelectValue placeholder="Select equipment..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="tractor">Tractor</SelectItem>
                                    <SelectItem value="harvester">Harvester</SelectItem>
                                    <SelectItem value="drone">Farming Drone</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                            <InfoBox icon={<CircleDollarSign/>} title="Rent Price" value="₹1,200 / day" />
                            <InfoBox icon={<Percent/>} title="Govt. Subsidy" value="40%" />
                            <InfoBox icon={<CalendarDays/>} title="Min. Duration" value="1 Day" />
                        </div>
                        <Button className="w-full font-bold text-lg py-6" disabled>Rent Equipment</Button>
                        <p className="text-center text-xs text-muted-foreground">Rental functionality is currently disabled. Feature coming soon!</p>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

const InfoBox = ({ icon, title, value }: { icon: React.ReactNode, title: string, value: string }) => (
    <div className="bg-background/30 p-4 rounded-lg">
        <div className="flex items-center justify-center gap-2 text-primary">{icon}{title}</div>
        <p className="text-2xl font-bold text-accent mt-2">{value}</p>
    </div>
)
