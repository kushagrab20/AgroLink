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
    services: ("Loans" | "Equipment" | "Booking" | "Seeds")[];
    rates?: EquipmentRates; // Monthly rental rates
};

export const organizations: Organization[] = [
    { 
        id: "kvk-nashik", 
        name: "Krishi Vikas Kendra", 
        location: "Nashik District", 
        contact: "9876543210", 
        services: ["Loans", "Equipment", "Booking"],
        rates: {
            tractor: 20000,
            harvester: 55000,
        }
    },
    { 
        id: "gas-pune", 
        name: "Gramin Agri Society", 
        location: "Pune Division", 
        contact: "8765432109", 
        services: ["Equipment", "Booking", "Seeds"],
        rates: {
            tractor: 22000,
            drone: 16000,
        }
    },
    { 
        id: "fff-nagpur", 
        name: "FarmFuture Foundation", 
        location: "Nagpur", 
        contact: "7654321098", 
        services: ["Loans", "Seeds"] 
    },
    { 
        id: "dps-aurangabad", 
        name: "Dharti Putra Sahakari", 
        location: "Aurangabad", 
        contact: "6543210987", 
        services: ["Equipment", "Booking"],
        rates: {
            tractor: 21000,
            harvester: 50000,
            drone: 15000,
        }
    },
];
