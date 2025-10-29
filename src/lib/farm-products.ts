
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
        imageUrl: "https://images.unsplash.com/photo-1507633698782-f4461c3b5313?q=80&w=800&auto=format&fit=crop",
        description: "Certified high-yield wheat seeds for rabi season."
    },
    {
        id: "prod-2",
        name: "Organic NPK Fertilizer",
        category: "Fertilizers",
        price: "₹1,200 / 50kg bag",
        imageUrl: "https://images.unsplash.com/photo-1601695577995-8a428c5043de?q=80&w=800&auto=format&fit=crop",
        description: "Balanced NPK fertilizer for all crop types."
    },
    {
        id: "prod-3",
        name: "Hand Trowel",
        category: "Tools",
        price: "₹350",
        imageUrl: "https://images.unsplash.com/photo-1591958643590-2181775f426a?q=80&w=800&auto=format&fit=crop",
        description: "Durable, rust-resistant hand trowel for planting and weeding."
    },
    {
        id: "prod-4",
        name: "Neem Oil Bio-Pesticide",
        category: "Pesticides",
        price: "₹700 / liter",
        imageUrl: "https://images.unsplash.com/photo-1632734185197-b89e37b777a8?q=80&w=800&auto=format&fit=crop",
        description: "Effective organic solution for controlling common pests."
    },
];
