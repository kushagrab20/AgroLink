"use client";

import { useState, useTransition, useMemo } from "react";
import { format } from "date-fns";
import { DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent } from "@/components/ui/card";
import { Wrench, CalendarIcon, CircleDollarSign, Percent, Tag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { bookServiceAction } from "@/app/actions";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { organizations } from "@/lib/organizations";
import { cn } from "@/lib/utils";

const serviceOrganizations = organizations.filter(org => org.services.includes("Booking"));

const serviceRates: { [key: string]: number } = {
    plowing: 500, // Price per acre
    harvesting: 800,
    spraying: 300,
};

const categoryDiscounts: { [key: string]: number } = {
    small: 0.5, // 50% discount
    medium: 0.25, // 25% discount
    large: 0, // 0% discount
};

export default function ServiceBookingForm() {
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);
    const { toast } = useToast();

    const [service, setService] = useState("");
    const [area, setArea] = useState("");
    const [date, setDate] = useState<Date | undefined>();
    const [organization, setOrganization] = useState("");
    const [farmerCategory, setFarmerCategory] = useState("medium");
    
    const { baseCost, discount, totalCost } = useMemo(() => {
        const base = (service && area && serviceRates[service]) ? serviceRates[service] * Number(area) : 0;
        const discountPercentage = categoryDiscounts[farmerCategory] || 0;
        const discountAmount = base * discountPercentage;
        const total = base - discountAmount;
        return { baseCost: base, discount: discountAmount, totalCost: total };
    }, [service, area, farmerCategory]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setSuccess(false);

        if (!date) {
            setError("Please select a date for the service.");
            return;
        }

        const formData = new FormData(event.currentTarget);
        formData.set('date', format(date, "PPP"));


        startTransition(async () => {
            const response = await bookServiceAction(formData);
            if (response.error) {
                setError(response.error);
            } else {
                setSuccess(true);
                setService("");
                setArea("");
                setDate(undefined);
                setOrganization("");
                setFarmerCategory("medium");
                toast({
                    title: "Service Booked!",
                    description: "Your service request has been sent to the selected organization.",
                });
            }
        });
    };


    return (
        <>
            <DialogHeader className="p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                    <Wrench className="w-8 h-8 text-accent" />
                    <div>
                        <DialogTitle className="text-2xl font-headline text-accent">Book a Farming Service</DialogTitle>
                        <DialogDescription>Fill the form to book a service from a local provider.</DialogDescription>
                    </div>
                </div>
            </DialogHeader>
            <div className="p-6">
                <Card className="bg-card/50 border-primary/20">
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-6 pt-6">
                             {error && (
                                <Alert variant="destructive">
                                    <AlertTitle>Booking Failed</AlertTitle>
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}
                            {success && (
                                <Alert className="border-green-500/50 bg-green-500/10 text-green-200">
                                    <AlertTitle className="text-green-400">Success!</AlertTitle>
                                    <AlertDescription>Your booking is confirmed. The provider will contact you shortly.</AlertDescription>
                                </Alert>
                            )}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="service">Service Type</Label>
                                    <Select name="service" required value={service} onValueChange={setService}>
                                        <SelectTrigger id="service" className="bg-background/50 border-primary/30">
                                            <SelectValue placeholder="Select..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="plowing">Plowing & Tilling</SelectItem>
                                            <SelectItem value="harvesting">Harvesting</SelectItem>
                                            <SelectItem value="spraying">Pesticide Spraying</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="category">Farmer Category</Label>
                                    <Select name="category" required value={farmerCategory} onValueChange={setFarmerCategory}>
                                        <SelectTrigger id="category" className="bg-background/50 border-primary/30">
                                            <SelectValue placeholder="Select..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="small">Small & Marginal</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="large">Large</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="area">Area (in Acres)</Label>
                                    <Input id="area" name="area" type="number" placeholder="e.g., 5" required value={area} onChange={(e) => setArea(e.target.value)} className="bg-background/50 border-primary/30" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="date">Preferred Date</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                            "w-full justify-start text-left font-normal bg-background/50 border-primary/30",
                                            !date && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {date ? format(date, "PPP") : <span>Pick a date</span>}
                                        </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                                mode="single"
                                                selected={date}
                                                onSelect={setDate}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="organization">Service Provider</Label>
                                <Select name="organization" required value={organization} onValueChange={setOrganization}>
                                    <SelectTrigger id="organization" className="bg-background/50 border-primary/30">
                                        <SelectValue placeholder="Select a provider..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {serviceOrganizations.map(org => (
                                             <SelectItem key={org.id} value={org.id}>{org.name} - {org.location}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                             <div className="grid grid-cols-3 gap-4 text-center">
                                <InfoBox icon={<Tag/>} title="Base Cost" value={`₹${baseCost.toLocaleString()}`} />
                                <InfoBox icon={<Percent/>} title="Discount" value={`- ₹${discount.toLocaleString()}`} />
                                <InfoBox icon={<CircleDollarSign/>} title="Final Cost" value={`₹${totalCost.toLocaleString()}`} isAccent/>
                            </div>

                            <Button type="submit" className="w-full font-bold text-lg py-6" disabled={isPending || !service || !area || !date || !organization}>
                                {isPending ? "Booking..." : "Book Service"}
                            </Button>
                        </CardContent>
                    </form>
                </Card>
            </div>
        </>
    );
}

const InfoBox = ({ icon, title, value, isAccent }: { icon: React.ReactNode, title: string, value: string, isAccent?: boolean }) => (
    <div className="bg-background/30 p-4 rounded-lg">
        <div className={cn("flex items-center justify-center gap-2", isAccent ? "text-accent" : "text-primary")}>{icon}{title}</div>
        <p className={cn("text-xl font-bold mt-2", isAccent ? "text-accent" : "text-foreground")}>{value}</p>
    </div>
);
