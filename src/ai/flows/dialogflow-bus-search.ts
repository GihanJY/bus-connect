'use server';

/**
 * @fileOverview A Genkit flow for handling Dialogflow bus search queries.
 *
 * - dialogflowBusSearch - A function that takes departure city, arrival city, and travel date as input and returns available bus schedules.
 * - DialogflowBusSearchInput - The input type for the dialogflowBusSearch function.
 * - DialogflowBusSearchOutput - The return type for the dialogflowBusSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DialogflowBusSearchInputSchema = z.object({
  departureCity: z.string().describe('The city of departure.'),
  arrivalCity: z.string().describe('The city of arrival.'),
  travelDate: z.string().describe('The date of travel (YYYY-MM-DD).'),
});
export type DialogflowBusSearchInput = z.infer<typeof DialogflowBusSearchInputSchema>;

const DialogflowBusSearchOutputSchema = z.object({
  busSchedules: z.string().describe('A summary of available bus schedules.'),
});
export type DialogflowBusSearchOutput = z.infer<typeof DialogflowBusSearchOutputSchema>;

export async function dialogflowBusSearch(input: DialogflowBusSearchInput): Promise<DialogflowBusSearchOutput> {
  return dialogflowBusSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dialogflowBusSearchPrompt',
  input: {schema: DialogflowBusSearchInputSchema},
  output: {schema: DialogflowBusSearchOutputSchema},
  prompt: `You are a helpful assistant that provides bus schedules based on user queries.

   departureCity: {{{departureCity}}}.
   arrivalCity: {{{arrivalCity}}}.
   travelDate: {{{travelDate}}}.

  Provide a concise summary of available bus schedules for the given criteria.`, 
});

const dialogflowBusSearchFlow = ai.defineFlow(
  {
    name: 'dialogflowBusSearchFlow',
    inputSchema: DialogflowBusSearchInputSchema,
    outputSchema: DialogflowBusSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
