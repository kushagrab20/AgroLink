"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HandCoins } from "lucide-react";

export default function LoanRequestForm() {
    return (
        <Card className="bg-card/50 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <HandCoins className="w-6 h-6 text-primary" />
                    Loan Request Form
                </CardTitle>
                <CardDescription>Fill out the form below to apply for a government-subsidized loan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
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
    );
}
