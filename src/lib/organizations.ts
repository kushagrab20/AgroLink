
export type EquipmentRates = {
    tractor?: number;
    harvester?: number;
    drone?: number;
    plough?: number;
    rotavator?: number;
    seedDrill?: number;
    sprayer?: number;
    transplanter?: number;
    cultivator?: number;
    waterPump?: number;
    thresher?: number;
    reaper?: number;
    laserLeveler?: number;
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
            tractor: 1250,
            harvester: 3000,
            drone: 2250,
            plough: 600,
            rotavator: 900,
            seedDrill: 1100,
            waterPump: 500,
            laserLeveler: 3500,
        }
    },
    { 
        id: "gas-pune", 
        name: "Gramin Agri Society", 
        location: "Pune Division", 
        contact: "8765432109", 
        services: ["Equipment", "Booking", "Seeds"],
        rates: {
            tractor: 1400,
            drone: 2000,
            sprayer: 750,
            transplanter: 1500,
            cultivator: 650,
            reaper: 1250,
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
            tractor: 1300,
            harvester: 3750,
            drone: 2500,
            rotavator: 1000,
            thresher: 1750,
            waterPump: 600,
        }
    },
];

    
