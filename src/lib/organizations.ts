export type Organization = {
    id: string;
    name: string;
    location: string;
    contact: string;
    services: ("Loans" | "Equipment" | "Training" | "Seeds")[];
};

export const organizations: Organization[] = [
    { id: "kvk", name: "Krishi Vikas Kendra", location: "Nashik District", contact: "9876543210", services: ["Loans", "Equipment"] },
    { id: "gas", name: "Gramin Agri Society", location: "Pune Division", contact: "8765432109", services: ["Equipment", "Training"] },
    { id: "fff", name: "FarmFuture Foundation", location: "Nagpur", contact: "7654321098", services: ["Loans", "Seeds"] },
    { id: "dps", name: "Dharti Putra Sahakari", location: "Aurangabad", contact: "6543210987", services: ["Equipment"] },
];
