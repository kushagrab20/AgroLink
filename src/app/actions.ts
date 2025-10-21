"use server";

import { diagnoseCropDisease } from "@/ai/flows/crop-doctor-disease-diagnosis";
import type { DiagnoseCropDiseaseInput } from "@/ai/flows/crop-doctor-disease-diagnosis";
import { z } from "zod";

const ActionInputSchema = z.object({
  photoDataUri: z.string().min(1, { message: "Photo is required." }),
  description: z.string(),
});

export async function diagnoseCropDiseaseAction(formData: FormData) {
  const rawInput = {
    photoDataUri: formData.get('photoDataUri'),
    description: formData.get('description'),
  };

  const validation = ActionInputSchema.safeParse(rawInput);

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
