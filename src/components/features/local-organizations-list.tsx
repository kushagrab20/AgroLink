import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const organizations = [
    { name: "Krishi Vikas Kendra", location: "Nashik District", contact: "9876543210", services: ["Loans", "Equipment"] },
    { name: "Gramin Agri Society", location: "Pune Division", contact: "8765432109", services: ["Equipment", "Training"] },
    { name: "FarmFuture Foundation", location: "Nagpur", contact: "7654321098", services: ["Loans", "Seeds"] },
    { name: "Dharti Putra Sahakari", location: "Aurangabad", contact: "6543210987", services: ["Equipment"] },
];

export default function LocalOrganizationsList() {
    return (
        <Card className="bg-card/50 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Building2 className="w-6 h-6 text-primary" />
                    Registered Local Organizations
                </CardTitle>
                <CardDescription>Approved organizations in your area that distribute equipment or manage loans.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {organizations.map((org, index) => (
                    <div key={index} className="p-4 bg-background/30 rounded-lg border border-primary/10 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-lg text-primary">{org.name}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                <span className="flex items-center gap-1"><MapPin className="w-3 h-3"/> {org.location}</span>
                                <span className="flex items-center gap-1"><Phone className="w-3 h-3"/> {org.contact}</span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            {org.services.map(service => (
                                <Badge key={service} variant="secondary" className="bg-accent/20 text-accent-foreground">{service}</Badge>
                            ))}
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
