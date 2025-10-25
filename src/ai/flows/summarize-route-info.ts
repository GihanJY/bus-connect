'use server';
/**
 * @fileOverview Summarizes bus route information using generative AI.
 *
 * - summarizeRouteInfo - A function that summarizes the route information.
 * - SummarizeRouteInfoInput - The input type for the summarizeRouteInfo function.
 * - SummarizeRouteInfoOutput - The return type for the summarizeRouteInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeRouteInfoInputSchema = z.object({
  routeDetails: z.string().describe('Detailed information about the bus route.'),
});
export type SummarizeRouteInfoInput = z.infer<typeof SummarizeRouteInfoInputSchema>;

const SummarizeRouteInfoOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the bus route information.'),
});
export type SummarizeRouteInfoOutput = z.infer<typeof SummarizeRouteInfoOutputSchema>;

export async function summarizeRouteInfo(input: SummarizeRouteInfoInput): Promise<SummarizeRouteInfoOutput> {
  return summarizeRouteInfoFlow(input);
}

const summarizeRouteInfoPrompt = ai.definePrompt({
  name: 'summarizeRouteInfoPrompt',
  input: {schema: SummarizeRouteInfoInputSchema},
  output: {schema: SummarizeRouteInfoOutputSchema},
  prompt: `Summarize the following bus route information in a concise and easy-to-understand manner:\n\n{{{routeDetails}}}`, 
});

const summarizeRouteInfoFlow = ai.defineFlow(
  {
    name: 'summarizeRouteInfoFlow',
    inputSchema: SummarizeRouteInfoInputSchema,
    outputSchema: SummarizeRouteInfoOutputSchema,
  },
  async input => {
    const {output} = await summarizeRouteInfoPrompt(input);
    return output!;
  }
);
