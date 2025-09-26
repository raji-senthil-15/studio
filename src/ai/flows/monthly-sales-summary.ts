'use server';

/**
 * @fileOverview Generates a monthly sales summary using AI.
 *
 * - generateMonthlySalesSummary - A function that generates the sales summary.
 * - MonthlySalesSummaryInput - The input type for the generateMonthlySalesSummary function.
 * - MonthlySalesSummaryOutput - The return type for the generateMonthlySalesSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MonthlySalesSummaryInputSchema = z.object({
  salesData: z.array(
    z.object({
      productName: z.string(),
      price: z.number(),
      quantity: z.number(),
      totalAmount: z.number(),
      salesDate: z.string(), // Consider using a date type if possible
    })
  ).describe('An array of sales records for the month.'),
});
export type MonthlySalesSummaryInput = z.infer<typeof MonthlySalesSummaryInputSchema>;

const MonthlySalesSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the total sales amount for the current month.'),
});
export type MonthlySalesSummaryOutput = z.infer<typeof MonthlySalesSummaryOutputSchema>;

export async function generateMonthlySalesSummary(input: MonthlySalesSummaryInput): Promise<MonthlySalesSummaryOutput> {
  return monthlySalesSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'monthlySalesSummaryPrompt',
  input: {schema: MonthlySalesSummaryInputSchema},
  output: {schema: MonthlySalesSummaryOutputSchema},
  prompt: `You are a sales analyst. Generate a summary of the total sales amount for the current month.

Sales Data: {{{salesData}}}

Summary:`,
});

const monthlySalesSummaryFlow = ai.defineFlow(
  {
    name: 'monthlySalesSummaryFlow',
    inputSchema: MonthlySalesSummaryInputSchema,
    outputSchema: MonthlySalesSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
