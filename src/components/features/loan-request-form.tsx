"use client";

import { useState, useTransition } from "react";
import { DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HandCoins } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { submitLoanRequestAction } from "@/app/actions";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { organizations } from "@/lib/organizations";
import { useUser } from "@/firebase";

const loanOrganizations = organizations.filter(org => org.services.includes("Loans"));

export default function LoanRequestForm() {
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);
    const { toast } = useToast();
    const { user, isUserLoading } = useUser();

    const [purpose, setPurpose] = useState("");
    const [amount, setAmount] = useState("");
    const [duration, setDuration] = useState("");
    const [organization, setOrganization] = useState("");


    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!user) {
            setError("You must be logged in to submit a request.");
            return;
        }

        setError(null);
        setSuccess(false);

        const formData = new FormData(event.currentTarget);
        formData.set('organization', organization);
        formData.set('userId', user.uid);


        startTransition(async () => {
            const response = await submitLoanRequestAction(formData);
            if (response.error) {
                setError(response.error);
            } else {
                setSuccess(true);
                setPurpose("");
                setAmount("");
                setDuration("");
                setOrganization("");
                toast({
                    title: "Application Submitted!",
                    description: "Your loan request has been successfully submitted for review.",
                });
            }
        });
    };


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
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-6 pt-6">
                             {error && (
                                <Alert variant="destructive">
                                    <AlertTitle>Submission Failed</AlertTitle>
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}
                            {success && (
                                <Alert className="border-green-500/50 bg-green-500/10 text-green-200">
                                    <AlertTitle className="text-green-400">Success!</AlertTitle>
                                    <AlertDescription>Your loan application has been submitted. You can check its status on the tracking page.</AlertDescription>
                                </Alert>
                            )}
                            <div className="space-y-2">
                                <Label htmlFor="purpose">Loan Purpose</Label>
                                <Select name="purpose" required value={purpose} onValueChange={setPurpose}>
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
                                    <Input id="amount" name="amount" type="number" placeholder="e.g., 50000" required value={amount} onChange={(e) => setAmount(e.target.value)} className="bg-background/50 border-primary/30" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="duration">Duration (Months)</Label>
                                    <Input id="duration" name="duration" type="number" placeholder="e.g., 24" required value={duration} onChange={(e) => setDuration(e.target.value)} className="bg-background/50 border-primary/30" />
                                </div>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="organization">Select Organization</Label>
                                <Select name="organization" required value={organization} onValueChange={setOrganization}>
                                    <SelectTrigger id="organization" className="bg-background/50 border-primary/30">
                                        <SelectValue placeholder="Select an organization..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {loanOrganizations.map(org => (
                                             <SelectItem key={org.id} value={org.id}>{org.name} - {org.location}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button type="submit" className="w-full font-bold text-lg py-6" disabled={isPending || isUserLoading}>
                                {isPending ? "Submitting..." : "Submit Loan Application"}
                            </Button>
                        </CardContent>
                    </form>
                </Card>
            </div>
        </>
    );
}
