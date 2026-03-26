'use server';
/**
 * @fileOverview An AI agent that analyzes current inventory and sales forecasts
 * to provide actionable suggestions for optimizing stock levels.
 *
 * - optimizeInventorySuggestions - A function that handles the inventory optimization process.
 * - InventoryOptimizationInput - The input type for the optimizeInventorySuggestions function.
 * - InventoryOptimizationOutput - The return type for the optimizeInventorySuggestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InventoryItemSchema = z.object({
  make: z.string().describe('The make of the vehicle, e.g., "Tesla".'),
  model: z.string().describe('The model of the vehicle, e.g., "Model 3".'),
  trim: z.string().optional().describe('The trim level of the vehicle, e.g., "Long Range".'),
  year: z.number().describe('The manufacturing year of the vehicle, e.g., 2023.'),
  quantity: z.number().int().positive().describe('The current number of this vehicle in stock.'),
  cost: z.number().positive().describe('The dealership acquisition cost of the vehicle.'),
  sellingPrice: z.number().positive().describe('The average selling price of the vehicle.'),
  status: z.enum(['Available', 'Incoming', 'Reserved', 'Sold']).describe('The current status of the vehicle.'),
});

const SalesForecastItemSchema = z.object({
  make: z.string().describe('The make of the vehicle.'),
  model: z.string().describe('The model of the vehicle.'),
  period: z.string().describe('The forecast period, e.g., "next 3 months", "Q4 2024".'),
  expectedSales: z.number().int().nonnegative().describe('The number of expected sales for this vehicle in the given period.'),
  confidence: z.number().min(0).max(1).describe('Confidence level of the forecast (0 to 1, where 1 is high confidence).'),
});

const InventoryOptimizationInputSchema = z.object({
  currentInventory: z.array(InventoryItemSchema).describe('A list of all vehicles currently in the dealership\'s inventory.'),
  salesForecasts: z.array(SalesForecastItemSchema).describe('A list of sales forecasts for various vehicle models over different periods.'),
  businessGoals: z.string().optional().describe('Optional: Specific business goals or challenges, e.g., "reduce holding costs", "increase market share for EVs".'),
});
export type InventoryOptimizationInput = z.infer<typeof InventoryOptimizationInputSchema>;

const InventoryOptimizationSuggestionSchema = z.object({
  category: z.string().describe('The category of the suggestion, e.g., "Stock Adjustment", "Marketing Strategy", "Pricing".'),
  suggestion: z.string().describe('The detailed suggestion for inventory optimization.'),
  impact: z.string().optional().describe('Potential impact of implementing the suggestion, e.g., "High profitability", "Moderate risk reduction".'),
  priority: z.enum(['High', 'Medium', 'Low']).optional().describe('The suggested priority for implementing this suggestion.'),
});

const InventoryOptimizationOutputSchema = z.object({
  overallSummary: z.string().describe('A high-level summary of the inventory and key observations.'),
  suggestions: z.array(InventoryOptimizationSuggestionSchema).describe('A list of actionable suggestions for optimizing inventory.'),
  warnings: z.array(z.string()).optional().describe('Any warnings or potential risks identified.'),
});
export type InventoryOptimizationOutput = z.infer<typeof InventoryOptimizationOutputSchema>;

export async function optimizeInventorySuggestions(input: InventoryOptimizationInput): Promise<InventoryOptimizationOutput> {
  return inventoryOptimizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'inventoryOptimizationPrompt',
  input: { schema: InventoryOptimizationInputSchema },
  output: { schema: InventoryOptimizationOutputSchema },
  prompt: `You are an expert automotive inventory manager AI, specializing in optimizing stock levels for car dealerships based on current inventory and sales forecasts.

Your task is to analyze the provided current inventory and sales forecast data, and generate actionable suggestions to optimize stock levels, improve efficiency, and enhance profitability.

Here is the current inventory:
{{#each currentInventory}}
- Make: {{{make}}}, Model: {{{model}}} ({{year}}{{#if trim}}, Trim: {{{trim}}}{{/if}}), Quantity: {{{quantity}}}, Cost: {{{cost}}}, Selling Price: {{{sellingPrice}}}, Status: {{{status}}}
{{/each}}

Here are the sales forecasts:
{{#each salesForecasts}}
- Make: {{{make}}}, Model: {{{model}}}, Period: {{{period}}}, Expected Sales: {{{expectedSales}}}, Confidence: {{{confidence}}}
{{/each}}

{{#if businessGoals}}
Consider the following specific business goals or challenges: {{{businessGoals}}}.
{{/if}}

Based on this information, provide:
1. An overall summary of the inventory situation and key observations.
2. A list of actionable, specific suggestions for inventory optimization, including their category, detailed suggestion, potential impact, and priority.
3. Any important warnings or potential risks.

Ensure your output strictly adheres to the InventoryOptimizationOutputSchema.`,
});

const inventoryOptimizationFlow = ai.defineFlow(
  {
    name: 'inventoryOptimizationFlow',
    inputSchema: InventoryOptimizationInputSchema,
    outputSchema: InventoryOptimizationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
