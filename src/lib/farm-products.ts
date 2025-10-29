
export type FarmProduct = {
    id: string;
    name: string;
    category: string;
    price: string;
    imageUrl: string;
    description: string;
};

export const farmProducts: FarmProduct[] = [
    {
        id: "prod-1",
        name: "High-Yield Wheat Seeds",
        category: "Seeds",
        price: "₹850 / 10kg",
        imageUrl: "https://picsum.photos/seed/wheat-seeds/800/800",
        description: "Certified high-yield wheat seeds for rabi season."
    },
    {
        id: "prod-2",
        name: "Organic NPK Fertilizer",
        category: "Fertilizers",
        price: "₹1,200 / 50kg bag",
        imageUrl: "https://picsum.photos/seed/fertilizer-bag/800/800",
        description: "Balanced NPK fertilizer for all crop types."
    },
    {
        id: "prod-3",
        name: "Hand Trowel",
        category: "Tools",
        price: "₹350",
        imageUrl: "https://picsum.photos/seed/gardening-trowel/800/800",
        description: "Durable, rust-resistant hand trowel for planting and weeding."
    },
    {
        id: "prod-4",
        name: "Neem Oil Bio-Pesticide",
        category: "Pesticides",
        price: "₹700 / liter",
        imageUrl: "https://picsum.photos/seed/pesticide-bottle/800/800",
        description: "Effective organic solution for controlling common pests."
    },
];
