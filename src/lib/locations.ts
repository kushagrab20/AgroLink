
export type City = {
    name: string;
};

export type State = {
    name: string;
    cities: City[];
};

export const indianStates: State[] = [
    {
        name: "Andhra Pradesh",
        cities: [
            { name: "Visakhapatnam" },
            { name: "Vijayawada" },
            { name: "Guntur" },
            { name: "Nellore" },
        ],
    },
    {
        name: "Maharashtra",
        cities: [
            { name: "Mumbai" },
            { name: "Pune" },
            { name: "Nagpur" },
            { name: "Nashik" },
            { name: "Aurangabad" },
        ],
    },
    {
        name: "Karnataka",
        cities: [
            { name: "Bengaluru" },
            { name: "Mysuru" },
            { name: "Mangaluru" },
            { name: "Hubballi" },
        ],
    },
    {
        name: "Tamil Nadu",
        cities: [
            { name: "Chennai" },
            { name: "Coimbatore" },
            { name: "Madurai" },
            { name: "Tiruchirappalli" },
        ],
    },
    {
        name: "Uttar Pradesh",
        cities: [
            { name: "Lucknow" },
            { name: "Kanpur" },
            { name: "Agra" },
            { name: "Varanasi" },
        ],
    },
     {
        name: "Gujarat",
        cities: [
            { name: "Ahmedabad" },
            { name: "Surat" },
            { name: "Vadodara" },
            { name: "Rajkot" },
        ],
    },
];
