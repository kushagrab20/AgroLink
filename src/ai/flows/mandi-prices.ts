'use server';
/**
 * @fileOverview Generates a simulated market price for a given crop.
 *
 * - getMandiPrice - A function that handles the price generation.
 * - MandiPriceInput - The input type for the getMandiPrice function.
 * - MandiPriceOutput - The return type for the getMandiPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MandiPriceInputSchema = z.object({
  cropNames: z.array(z.string()).describe('The names of the crops to get the price for.'),
});
export type MandiPriceInput = z.infer<typeof MandiPriceInputSchema>;

const PriceDataSchema = z.object({
  cropName: z.string().describe("The name of the crop."),
  price: z.string().describe("The simulated market price of the crop, including units (e.g., '₹2,500 / quintal')."),
  trend: z.enum(['up', 'down', 'stable']).describe("The recent price trend."),
});

const MandiPriceOutputSchema = z.object({
  prices: z.array(PriceDataSchema).describe("An array of price data for the requested crops."),
});
export type MandiPriceOutput = z.infer<typeof MandiPriceOutputSchema>;

export async function getMandiPrice(input: MandiPriceInput): Promise<MandiPriceOutput> {
  return mandiPriceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mandiPricePrompt',
  input: {schema: MandiPriceInputSchema},
  output: {schema: MandiPriceOutputSchema},
  prompt: `You are an agricultural market data simulator.

  For each of the following crop names, generate a realistic but *simulated* real-time market price (Mandi price):
  {{#each cropNames}}
  - {{{this}}}
  {{/each}}

  - The price **MUST** be in Indian Rupees (₹) per quintal. Always use the "₹" symbol and format it like "₹2,350 / quintal".
  - The price should fluctuate slightly each time to simulate real-time changes.
  - Also provide a price trend for each crop: 'up', 'down', or 'stable'.
  - Return the data as an array in the 'prices' field.

  Example for "Wheat": "₹2,350 / quintal", trend: "up"
  Example for "Tomato": "₹1,800 / quintal", trend: "down"
  `,
});

const mandiPriceFlow = ai.defineFlow(
  {
    name: 'mandiPriceFlow',
    inputSchema: MandiPriceInputSchema,
    outputSchema: MandiPriceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
