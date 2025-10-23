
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
            tractor: 2500,
            harvester: 6000,
            drone: 4500,
            plough: 1200,
            rotavator: 1800,
            seedDrill: 2200,
            waterPump: 1000,
            laserLeveler: 7000,
        }
    },
    { 
        id: "gas-pune", 
        name: "Gramin Agri Society", 
        location: "Pune Division", 
        contact: "8765432109", 
        services: ["Equipment", "Booking", "Seeds"],
        rates: {
            tractor: 2800,
            drone: 4000,
            sprayer: 1500,
            transplanter: 3000,
            cultivator: 1300,
            reaper: 2500,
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
            tractor: 2600,
            harvester: 7500,
            drone: 5000,
            rotavator: 2000,
            thresher: 3500,
            waterPump: 1200,
        }
    },
];

    