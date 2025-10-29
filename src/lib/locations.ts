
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
        cities: [ { name: "Visakhapatnam" }, { name: "Vijayawada" }, { name: "Guntur" }, { name: "Nellore" }, { name: "Kurnool" }, { name: "Tirupati" } ],
    },
    {
        name: "Arunachal Pradesh",
        cities: [ { name: "Itanagar" }, { name: "Tawang" }, { name: "Ziro" } ],
    },
    {
        name: "Assam",
        cities: [ { name: "Guwahati" }, { name: "Dibrugarh" }, { name: "Silchar" }, { name: "Jorhat" } ],
    },
    {
        name: "Bihar",
        cities: [ { name: "Patna" }, { name: "Gaya" }, { name: "Bhagalpur" }, { name: "Muzaffarpur" } ],
    },
    {
        name: "Chhattisgarh",
        cities: [ { name: "Raipur" }, { name: "Bhilai" }, { name: "Bilaspur" }, { name: "Korba" } ],
    },
    {
        name: "Goa",
        cities: [ { name: "Panaji" }, { name: "Vasco da Gama" }, { name: "Margao" } ],
    },
    {
        name: "Gujarat",
        cities: [ { name: "Ahmedabad" }, { name: "Surat" }, { name: "Vadodara" }, { name: "Rajkot" } ],
    },
    {
        name: "Haryana",
        cities: [ { name: "Faridabad" }, { name: "Gurgaon" }, { name: "Panipat" }, { name: "Ambala" } ],
    },
    {
        name: "Himachal Pradesh",
        cities: [ { name: "Shimla" }, { name: "Manali" }, { name: "Dharamshala" } ],
    },
    {
        name: "Jharkhand",
        cities: [ { name: "Ranchi" }, { name: "Jamshedpur" }, { name: "Dhanbad" } ],
    },
    {
        name: "Karnataka",
        cities: [ { name: "Bengaluru" }, { name: "Mysuru" }, { name: "Mangaluru" }, { name: "Hubballi" } ],
    },
    {
        name: "Kerala",
        cities: [ { name: "Thiruvananthapuram" }, { name: "Kochi" }, { name: "Kozhikode" }, { name: "Thrissur" } ],
    },
    {
        name: "Madhya Pradesh",
        cities: [ { name: "Indore" }, { name: "Bhopal" }, { name: "Jabalpur" }, { name: "Gwalior" } ],
    },
    {
        name: "Maharashtra",
        cities: [ { name: "Mumbai" }, { name: "Pune" }, { name: "Nagpur" }, { name: "Nashik" }, { name: "Aurangabad" } ],
    },
    {
        name: "Manipur",
        cities: [ { name: "Imphal" } ],
    },
    {
        name: "Meghalaya",
        cities: [ { name: "Shillong" }, { name: "Tura" } ],
    },
    {
        name: "Mizoram",
        cities: [ { name: "Aizawl" } ],
    },
    {
        name: "Nagaland",
        cities: [ { name: "Kohima" }, { name: "Dimapur" } ],
    },
    {
        name: "Odisha",
        cities: [ { name: "Bhubaneswar" }, { name: "Cuttack" }, { name: "Rourkela" } ],
    },
    {
        name: "Punjab",
        cities: [ { name: "Ludhiana" }, { name: "Amritsar" }, { name: "Jalandhar" } ],
    },
    {
        name: "Rajasthan",
        cities: [ { name: "Jaipur" }, { name: "Jodhpur" }, { name: "Udaipur" }, { name: "Kota" } ],
    },
    {
        name: "Sikkim",
        cities: [ { name: "Gangtok" } ],
    },
    {
        name: "Tamil Nadu",
        cities: [ { name: "Chennai" }, { name: "Coimbatore" }, { name: "Madurai" }, { name: "Tiruchirappalli" } ],
    },
    {
        name: "Telangana",
        cities: [ { name: "Hyderabad" }, { name: "Warangal" }, { name: "Nizamabad" } ],
    },
    {
        name: "Tripura",
        cities: [ { name: "Agartala" } ],
    },
    {
        name: "Uttar Pradesh",
        cities: [ { name: "Lucknow" }, { name: "Kanpur" }, { name: "Agra" }, { name: "Varanasi" }, { name: "Meerut" }, { name: "Noida" } ],
    },
    {
        name: "Uttarakhand",
        cities: [ { name: "Dehradun" }, { name: "Haridwar" }, { name: "Nainital" } ],
    },
    {
        name: "West Bengal",
        cities: [ { name: "Kolkata" }, { name: "Asansol" }, { name: "Siliguri" }, { name: "Durgapur" } ],
    },
    {
        name: "Andaman and Nicobar Islands",
        cities: [ { name: "Port Blair" } ],
    },
    {
        name: "Chandigarh",
        cities: [ { name: "Chandigarh" } ],
    },
    {
        name: "Delhi",
        cities: [ { name: "New Delhi" }, { name: "Delhi" } ],
    },
    {
        name: "Jammu and Kashmir",
        cities: [ { name: "Srinagar" }, { name: "Jammu" } ],
    },
    {
        name: "Ladakh",
        cities: [ { name: "Leh" } ],
    },
    {
        name: "Lakshadweep",
        cities: [ { name: "Kavaratti" } ],
    },
    {
        name: "Puducherry",
        cities: [ { name: "Puducherry" } ],
    },
];
