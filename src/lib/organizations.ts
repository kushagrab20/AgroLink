export type EquipmentRates = {
    tractor?: number;
    harvester?: number;
    drone?: number;
};

export type Organization = {
    id: string;
    name: string;
    location: string;
    contact: string;
    services: ("Loans" | "Equipment" | "Training" | "Seeds")[];
    rates?: EquipmentRates; // Monthly rental rates
};

export const organizations: Organization[] = [
    { 
        id: "kvk", 
        name: "Krishi Vikas Kendra", 
        location: "Nashik District", 
        contact: "9876543210", 
        services: ["Loans", "Equipment", "Training"],
        rates: {
            tractor: 200,
            harvester: 550,
        }
    },
    { 
        id: "gas", 
        name: "Gramin Agri Society", 
        location: "Pune Division", 
        contact: "8765432109", 
        services: ["Equipment", "Training", "Seeds"],
        rates: {
            tractor: 220,
            drone: 160,
        }
    },
    { 
        id: "fff", 
        name: "FarmFuture Foundation", 
        location: "Nagpur", 
        contact: "7654321098", 
        services: ["Loans", "Seeds"] 
    },
    { 
        id: "dps", 
        name: "Dharti Putra Sahakari", 
        location: "Aurangabad", 
        contact: "6543210987", 
        services: ["Equipment", "Training"],
        rates: {
            tractor: 210,
            harvester: 500,
            drone: 150,
        }
    },
];
