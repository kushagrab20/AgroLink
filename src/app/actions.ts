
"use server";

import { diagnoseCropDisease } from "@/ai/flows/crop-doctor-disease-diagnosis";
import type { DiagnoseCropDiseaseInput } from "@/ai/flows/crop-doctor-disease-diagnosis";
import { calculateFertilizer } from "@/ai/flows/fertilizer-calculator";
import type { FertilizerCalculatorInput } from "@/ai/flows/fertilizer-calculator";
import { getWeatherForecast } from "@/ai/flows/weather-forecast";
import type { WeatherForecastInput } from "@/ai/flows/weather-forecast";
import { getMandiPrice } from "@/ai/flows/mandi-prices";
import type { MandiPriceInput } from "@/ai/flows/mandi-prices";
import { getSoilHealthGuide } from "@/ai/flows/soil-health-guide";
import type { SoilHealthGuideInput } from "@/ai/flows/soil-health-guide";
import { getWaterUseAdvice } from "@/ai/flows/water-use-advisor";
import type { WaterUseAdvisorInput } from "@/ai/flows/water-use-advisor";
import { askChatAssistant } from "@/ai/flows/chat-assistant";
import type { ChatAssistantInput } from "@/ai/flows/chat-assistant";
import { z } from "zod";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { initializeFirebase } from "@/firebase/server-init";

const DiagnoseActionInputSchema = z.object({
  photoDataUri: z.string().min(1, { message: "Photo is required." }),
  description: z.string(),
});

export async function diagnoseCropDiseaseAction(formData: FormData) {
  const rawInput = {
    photoDataUri: formData.get('photoDataUri'),
    description: formData.get('description'),
  };

  const validation = DiagnoseActionInputSchema.safeParse(rawInput);

  if (!validation.success) {
    return { error: "Invalid input.", details: validation.error.format() };
  }

  const input: DiagnoseCropDiseaseInput = validation.data;
  
  try {
    const result = await diagnoseCropDisease(input);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: "An unexpected error occurred during diagnosis." };
  }
}

const FertilizerActionInputSchema = z.object({
    landArea: z.coerce.number().min(0.1, { message: "Land area is required." }),
    areaUnit: z.enum(['acres', 'hectares']),
    cropType: z.string().min(1, { message: "Crop type is required." }),
});

export async function calculateFertilizerAction(formData: FormData) {
    const rawInput = {
        landArea: formData.get('landArea'),
        areaUnit: formData.get('areaUnit'),
        cropType: formData.get('cropType'),
    };

    const validation = FertilizerActionInputSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input.", details: validation.error.format() };
    }

    const input: FertilizerCalculatorInput = validation.data;

    try {
        const result = await calculateFertilizer(input);
        return { data: result };
    } catch (e) {
        console.error(e);
        return { error: "An unexpected error occurred during calculation." };
    }
}

const WeatherForecastActionInputSchema = z.object({
    location: z.string().min(2, { message: "Location is required." }),
});

export async function getWeatherForecastAction(formData: FormData) {
    const rawInput = {
        location: formData.get('location'),
    };

    const validation = WeatherForecastActionInputSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input.", details: validation.error.format() };
    }

    const input: WeatherForecastInput = validation.data;

    try {
        const result = await getWeatherForecast(input);
        return { data: result };
    } catch (e) {
        console.error(e);
        return { error: "An unexpected error occurred while fetching the forecast." };
    }
}

const MandiPriceActionInputSchema = z.object({
    cropName: z.string().min(1, { message: "Crop name is required." }),
});

export async function getMandiPriceAction(formData: FormData) {
    const rawInput = {
        cropName: formData.get('cropName'),
    };

    const validation = MandiPriceActionInputSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input.", details: validation.error.format() };
    }

    const input: MandiPriceInput = validation.data;

    try {
        const result = await getMandiPrice(input);
        return { data: result };
    } catch (e) {
        console.error(e);
        return { error: "An unexpected error occurred while fetching the price." };
    }
}

const SoilHealthGuideActionInputSchema = z.object({
    location: z.string().min(2, { message: "Location is required." }),
    cropType: z.string().min(1, { message: "Crop type is required." }),
});

export async function getSoilHealthGuideAction(formData: FormData) {
    const rawInput = {
        location: formData.get('location'),
        cropType: formData.get('cropType'),
    };
    
    const validation = SoilHealthGuideActionInputSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input.", details: validation.error.format() };
    }

    const input: SoilHealthGuideInput = validation.data;

    try {
        const result = await getSoilHealthGuide(input);
        return { data: result };
    } catch (e) {
        console.error(e);
        return { error: "An unexpected error occurred while fetching the guide." };
    }
}

const WaterUseAdvisorActionInputSchema = z.object({
    location: z.string().min(2, { message: "Location is required." }),
    cropType: z.string().min(1, { message: "Crop type is required." }),
});

export async function getWaterUseAdviceAction(formData: FormData) {
    const rawInput = {
        location: formData.get('location'),
        cropType: formData.get('cropType'),
    };
    
    const validation = WaterUseAdvisorActionInputSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input.", details: validation.error.format() };
    }

    const input: WaterUseAdvisorInput = validation.data;

    try {
        const result = await getWaterUseAdvice(input);
        return { data: result };
    } catch (e) {
        console.error(e);
        return { error: "An unexpected error occurred while fetching the advice." };
    }
}

const ChatAssistantActionInputSchema = z.object({
    query: z.string().min(1, { message: "Query is required." }),
});

export async function askChatAssistantAction(formData: FormData) {
    const rawInput = {
        query: formData.get('query'),
    };

    const validation = ChatAssistantActionInputSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input.", details: validation.error.format() };
    }
    
    const input: ChatAssistantInput = validation.data;

    try {
        const result = await askChatAssistant(input);
        return { data: result };
    } catch (e) {
        console.error(e);
        return { error: "An unexpected error occurred." };
    }
}

const LoanRequestSchema = z.object({
    userId: z.string().min(1),
    purpose: z.string().min(1, { message: "Loan purpose is required." }),
    amount: z.coerce.number().min(1, { message: "Loan amount is required." }),
    duration: z.coerce.number().min(1, { message: "Loan duration is required." }),
    organization: z.string().min(1, { message: "Organization is required." }),
});

export async function submitLoanRequestAction(formData: FormData) {
    const rawInput = {
        userId: formData.get('userId'),
        purpose: formData.get('purpose'),
        amount: formData.get('amount'),
        duration: formData.get('duration'),
        organization: formData.get('organization'),
    };

    const validation = LoanRequestSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input. Please fill out all fields." };
    }
    
    const {firestore} = initializeFirebase();
    const loanData = {
        purpose: validation.data.purpose,
        amount: validation.data.amount,
        duration: validation.data.duration,
        organizationId: validation.data.organization,
        userId: validation.data.userId,
        status: "Pending",
        dateRequested: serverTimestamp(),
    };
    const loanRequestsCollection = collection(firestore, 'users', validation.data.userId, 'loanRequests');

    try {
        await addDoc(loanRequestsCollection, loanData);
        return { data: { message: "Loan application submitted successfully!" } };
    } catch (e: any) {
        // Handle potential errors, such as permission denied
        console.error("Firestore Error:", e);
        return { error: e.message || "Failed to submit loan application due to a server error." };
    }
}

const RentEquipmentSchema = z.object({
    userId: z.string().min(1),
    equipment: z.string().min(1, { message: "Equipment type is required." }),
    duration: z.coerce.number().min(1, { message: "Duration is required." }),
    durationUnit: z.enum(['days', 'months', 'year']),
    organization: z.string().min(1, { message: "Organization is required." }),
});

export async function rentEquipmentAction(formData: FormData) {
    const rawInput = {
        userId: formData.get('userId'),
        equipment: formData.get('equipment'),
        duration: formData.get('duration'),
        durationUnit: formData.get('durationUnit'),
        organization: formData.get('organization'),
    };

    const validation = RentEquipmentSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input. Please fill out all fields." };
    }
    
    const {firestore} = initializeFirebase();
    const equipmentRentalsCollection = collection(firestore, 'users', validation.data.userId, 'equipmentRentals');
    
    try {
        await addDoc(equipmentRentalsCollection, {
            equipmentType: validation.data.equipment,
            duration: validation.data.duration,
            durationUnit: validation.data.durationUnit,
            organizationId: validation.data.organization,
            userId: validation.data.userId,
            status: "Pending",
            requestDate: serverTimestamp(),
        });
        return { data: { message: "Rental request submitted successfully!" } };
    } catch (e: any) {
        return { error: e.message || "Failed to submit rental request." };
    }
}

const BookServiceSchema = z.object({
    userId: z.string().min(1),
    crop: z.string().min(1, { message: "Crop type is required." }),
    area: z.coerce.number().min(0.1, { message: "Area is required." }),
    date: z.string().min(1, { message: "Date is required." }),
    organization: z.string().min(1, { message: "Organization is required." }),
    plan: z.string().min(1, { message: "Plan is required." }),
});

export async function bookServiceAction(formData: FormData) {
    const rawInput = {
        userId: formData.get('userId'),
        crop: formData.get('crop'),
        area: formData.get('area'),
        date: formData.get('date'),
        organization: formData.get('organization'),
        plan: formData.get('plan'),
    };

    const validation = BookServiceSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input. Please fill out all fields." };
    }

    const {firestore} = initializeFirebase();
    const bookingsCollection = collection(firestore, 'users', validation.data.userId, 'farmingGroupBookings');

    try {
        await addDoc(bookingsCollection, {
            ...validation.data,
            service: "Full Crop Plan",
            status: "Pending",
            requestDate: serverTimestamp(),
        });
        return { data: { message: "Service booked successfully!" } };
    } catch (e: any) {
        return { error: e.message || "Failed to book service." };
    }
}

const SubmitInnovationSchema = z.object({
    userId: z.string().min(1),
    title: z.string().min(1, { message: "Innovation title is required." }),
    description: z.string().min(1, { message: "Description is required." }),
    imageUri: z.string().optional(),
});

export async function submitInnovationAction(formData: FormData) {
    const rawInput = {
        userId: formData.get('userId'),
        title: formData.get('title'),
        description: formData.get('description'),
        imageUri: formData.get('imageUri'),
    };

    const validation = SubmitInnovationSchema.safeParse(rawInput);

    if (!validation.success) {
        return { error: "Invalid input. Please fill out all required fields." };
    }
    
    const {firestore} = initializeFirebase();
    // Assuming a top-level collection for innovations for admin review
    const innovationsCollection = collection(firestore, 'innovations');

    try {
        await addDoc(innovationsCollection, {
            ...validation.data,
            status: "PendingReview",
            submittedAt: serverTimestamp(),
        });
        return { data: { message: "Innovation submitted for approval!" } };
    } catch (e: any) {
        return { error: e.message || "Failed to submit innovation." };
    }
}

const SellProduceSchema = z.object({
    sellerId: z.string().min(1),
    crop: z.string().min(1, { message: "Crop type is required." }),
    grade: z.string().min(1, { message: "Quality grade is required." }),
    quantity: z.coerce.number().min(0.1, { message: "Quantity is required." }),
    price: z.coerce.number().min(1, { message: "Price is required." }),
    imageUri: z.string().optional(),
});

export async function sellProduceAction(formData: FormData) {
    const rawInput = {
        sellerId: formData.get('sellerId'),
        crop: formData.get('crop'),
        grade: formData.get('grade'),
        quantity: formData.get('quantity'),
        price: formData.get('price'),
        imageUri: formData.get('imageUri'),
    };

    const validation = SellProduceSchema.safeParse(rawInput);
    
    if (!validation.success) {
        const errorMessages = validation.error.issues.map(issue => issue.message).join(' ');
        return { error: `Invalid input: ${errorMessages}` };
    }

    const {firestore} = initializeFirebase();
    const cropOffersCollection = collection(firestore, 'cropOffers');
    
    try {
        await addDoc(cropOffersCollection, {
            cropType: validation.data.crop,
            quality: validation.data.grade,
            offererType: 'Individual', // Assuming seller is always an individual for now
            ...validation.data,
            listedAt: serverTimestamp(),
        });
        return { data: { message: "Produce listed successfully!" } };
    } catch (e: any) {
        return { error: e.message || "Failed to list produce." };
    }
}

    