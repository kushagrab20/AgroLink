export type Innovation = {
    id: string;
    title: string;
    description: string;
    category: string;
    imageUrl: string;
};

export const innovations: Innovation[] = [
    {
        id: "drone-seeding",
        title: "Autonomous Drone Seeding",
        description: "Precision seeding and monitoring using AI-powered drones, increasing yield by up to 15% and reducing manual labor.",
        category: "Automation",
        imageUrl: "https://images.unsplash.com/photo-1623594657324-a136b6a383b7?w=800&q=80",
    },
    {
        id: "hydroponics",
        title: "Vertical Hydroponic Systems",
        description: "Soil-less farming in controlled environments, allowing for year-round cultivation with 90% less water usage.",
        category: "Sustainable Farming",
        imageUrl: "https://images.unsplash.com/photo-1605520339126-55ab2d49e6f1?w=800&q=80",
    },
    {
        id: "soil-sensors",
        title: "Smart Soil Sensors",
        description: "Real-time monitoring of soil moisture, pH, and nutrient levels, providing data-driven insights for optimal crop health.",
        category: "Data & Analytics",
        imageUrl: "https://images.unsplash.com/photo-1615789591457-74a63395c990?w=800&q=80",
    },
    {
        id: "bio-pesticides",
        title: "Advanced Bio-Pesticides",
        description: "Eco-friendly pest control solutions derived from natural sources, protecting crops without harming the environment.",
        category: "Crop Protection",
        imageUrl: "https://images.unsplash.com/photo-1572909998939-7ac04d6f8273?w=800&q=80",
    },
];
