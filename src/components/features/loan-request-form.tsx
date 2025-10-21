"use client";

import { DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HandCoins } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LoanRequestForm() {
    return (
        <>
            <DialogHeader className="p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                    <HandCoins className="w-8 h-8 text-accent" />
                    <div>
                        <DialogTitle className="text-2xl font-headline text-accent">Loan Request Form</DialogTitle>
                        <DialogDescription>Fill out the form below to apply for a government-subsidized loan.</DialogDescription>
                    </div>
                </div>
            </DialogHeader>
            <div className="p-6">
                <Card className="bg-card/50 border-primary/20">
                    <CardContent className="space-y-6 pt-6">
                        <div className="space-y-2">
                            <Label htmlFor="purpose">Loan Purpose</Label>
                            <Select>
                                <SelectTrigger id="purpose" className="bg-background/50 border-primary/30">
                                    <SelectValue placeholder="Select a purpose..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="crop">Crop Investment</SelectItem>
                                    <SelectItem value="tractor">Tractor Purchase</SelectItem>
                                    <SelectItem value="seeds">Seeds & Fertilizers</SelectItem>
                                    <SelectItem value="irrigation">Irrigation System</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="amount">Loan Amount (₹)</Label>
                                <Input id="amount" type="number" placeholder="e.g., 50000" className="bg-background/50 border-primary/30" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="duration">Duration (Months)</Label>
                                <Input id="duration" type="number" placeholder="e.g., 24" className="bg-background/50 border-primary/30" />
                            </div>
                        </div>
                        <Button className="w-full font-bold text-lg py-6" disabled>Submit Loan Application</Button>
                        <p className="text-center text-xs text-muted-foreground">Form submission is currently disabled. Feature coming soon!</p>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
