'use server';
/**
 * @fileOverview This file implements a Genkit flow to provide AI-generated summaries of sales predictions and underlying market trends.
 *
 * - getSalesPredictionInsights - A function that fetches sales prediction insights.
 * - SalesPredictionInsightsInput - The input type for the getSalesPredictionInsights function.
 * - SalesPredictionInsightsOutput - The return type for the getSalesPredictionInsights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SalesPredictionInsightsInputSchema = z.object({
  historicalSalesData: z.string().describe('A summary or raw data of historical sales figures for analysis.'),
  marketTrends: z.string().describe('A summary of current automotive market conditions, economic indicators, and industry trends.'),
  predictionPeriod: z.string().describe('The time period for which the sales predictions are requested (e.g., "next quarter", "next year").'),
});
export type SalesPredictionInsightsInput = z.infer<typeof SalesPredictionInsightsInputSchema>;

const SalesPredictionInsightsOutputSchema = z.object({
  salesPredictionSummary: z.string().describe('A detailed summary of the AI\'s sales predictions for the specified period.'),
  marketTrendAnalysis: z.string().describe('An analysis of how current market trends and conditions are expected to impact the dealership\'s sales.'),
  keyRecommendations: z.string().describe('Actionable recommendations for the dealership manager to strategize effectively based on the predictions and analysis.'),
});
export type SalesPredictionInsightsOutput = z.infer<typeof SalesPredictionInsightsOutputSchema>;

export async function getSalesPredictionInsights(input: SalesPredictionInsightsInput): Promise<SalesPredictionInsightsOutput> {
  return salesPredictionInsightsFlow(input);
}

const salesPredictionPrompt = ai.definePrompt({
  name: 'salesPredictionPrompt',
  input: { schema: SalesPredictionInsightsInputSchema },
  output: { schema: SalesPredictionInsightsOutputSchema },
  prompt: `You are an expert automotive retail analyst. Your task is to provide a concise and insightful summary of sales predictions and market trends for a car dealership.

Analyze the following historical sales data and current market trends to generate your insights for the {{{predictionPeriod}}}.

### Historical Sales Data:
{{{historicalSalesData}}}

### Current Market Trends:
{{{marketTrends}}}

Based on this information, provide:
1.  A "salesPredictionSummary" detailing expected sales performance, including key factors influencing the prediction.
2.  A "marketTrendAnalysis" explaining how the current market conditions and trends will likely affect the dealership's sales.
3.  "keyRecommendations" for the dealership manager to strategize effectively based on these predictions and analyses.`,
});

const salesPredictionInsightsFlow = ai.defineFlow(
  {
    name: 'salesPredictionInsightsFlow',
    inputSchema: SalesPredictionInsightsInputSchema,
    outputSchema: SalesPredictionInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await salesPredictionPrompt(input);
    return output!;
  }
);
