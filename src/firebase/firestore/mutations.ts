
'use client';

import { collection, addDoc, serverTimestamp, Firestore } from "firebase/firestore";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

// --- Loan Request ---
type LoanRequestData = {
    purpose: string;
    amount: number;
    duration: number;
    organizationId: string;
};

export async function submitLoanRequest(firestore: Firestore, userId: string, data: LoanRequestData) {
    const loanRequestsCollection = collection(firestore, 'users', userId, 'loanRequests');
    const loanData = {
        ...data,
        userId: userId,
        status: "Pending",
        dateRequested: serverTimestamp(),
    };
    
    try {
        await addDoc(loanRequestsCollection, loanData);
    } catch (error) {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: loanRequestsCollection.path,
            operation: 'create',
            requestResourceData: loanData
        }));
        throw error; // Re-throw to be caught by the calling transition
    }
}

// --- Equipment Rental ---
type EquipmentRentalData = {
    equipmentType: string;
    duration: number;
    durationUnit: string;
    organizationId: string;
};

export async function rentEquipment(firestore: Firestore, userId: string, data: EquipmentRentalData) {
    const equipmentRentalsCollection = collection(firestore, 'users', userId, 'equipmentRentals');
    const rentalData = {
        ...data,
        userId: userId,
        status: "Pending",
        requestDate: serverTimestamp(),
    };

    try {
        await addDoc(equipmentRentalsCollection, rentalData);
    } catch (error) {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: equipmentRentalsCollection.path,
            operation: 'create',
            requestResourceData: rentalData
        }));
        throw error;
    }
}

// --- Service Booking ---
type ServiceBookingData = {
    crop: string;
    area: number;
    bookingDate: string;
    organizationId: string;
    plan: string;
};

export async function bookService(firestore: Firestore, userId: string, data: ServiceBookingData) {
    const bookingsCollection = collection(firestore, 'users', userId, 'farmingGroupBookings');
    const bookingData = {
        ...data,
        userId: userId,
        service: "Full Crop Plan",
        status: "Pending",
        requestDate: serverTimestamp(),
    };

    try {
        await addDoc(bookingsCollection, bookingData);
    } catch (error) {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: bookingsCollection.path,
            operation: 'create',
            requestResourceData: bookingData
        }));
        throw error;
    }
}


// --- Innovation Submission ---
type InnovationData = {
    title: string;
    description: string;
    imageUri?: string;
};

export async function submitInnovation(firestore: Firestore, userId: string, data: InnovationData) {
    const innovationsCollection = collection(firestore, 'innovations');
    const innovationData = {
        ...data,
        userId: userId,
        status: "PendingReview",
        submittedAt: serverTimestamp(),
    };

    try {
        await addDoc(innovationsCollection, innovationData);
    } catch (error) {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: innovationsCollection.path,
            operation: 'create',
            requestResourceData: innovationData
        }));
        throw error;
    }
}

// --- Sell Produce ---
type ProduceOfferData = {
    cropType: string;
    quality: string;
    quantity: number;
    price: number;
    description?: string;
    imageUri?: string;
};

export async function listProduceForSale(firestore: Firestore, sellerId: string, data: ProduceOfferData) {
    const cropOffersCollection = collection(firestore, 'cropOffers');
    const offerData = {
        ...data,
        sellerId: sellerId,
        offererType: 'Individual', // Assuming seller is always an individual for now
        listedAt: serverTimestamp(),
    };

    try {
        await addDoc(cropOffersCollection, offerData);
    } catch (error) {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: cropOffersCollection.path,
            operation: 'create',
            requestResourceData: offerData
        }));
        throw error;
    }
}
