'use server';
/**
 * @fileOverview A Genkit flow for generating clear, concise vehicle health reports from diagnostic data.
 *
 * - automatedVehicleHealthReport - A function that handles the vehicle health report generation process.
 * - AutomatedVehicleHealthReportInput - The input type for the automatedVehicleHealthReport function.
 * - AutomatedVehicleHealthReportOutput - The return type for the automatedVehicleHealthReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomatedVehicleHealthReportInputSchema = z.object({
  diagnosticData: z.string().describe('Raw diagnostic data from the vehicle.'),
});
export type AutomatedVehicleHealthReportInput = z.infer<typeof AutomatedVehicleHealthReportInputSchema>;

const AutomatedVehicleHealthReportOutputSchema = z.object({
  summary: z
    .string()
    .describe("A clear, concise summary of the vehicle's health, suitable for explaining to a customer."),
  issues: z.array(z.string()).describe('A list of identified issues with the vehicle.'),
  recommendations: z
    .array(z.string())
    .describe('A list of recommended actions or repairs for the vehicle.'),
});
export type AutomatedVehicleHealthReportOutput = z.infer<typeof AutomatedVehicleHealthReportOutputSchema>;

export async function automatedVehicleHealthReport(
  input: AutomatedVehicleHealthReportInput
): Promise<AutomatedVehicleHealthReportOutput> {
  return automatedVehicleHealthReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automatedVehicleHealthReportPrompt',
  input: {schema: AutomatedVehicleHealthReportInputSchema},
  output: {schema: AutomatedVehicleHealthReportOutputSchema},
  prompt: `You are an expert automotive service advisor. Your task is to generate a clear, concise vehicle health report from the provided diagnostic data.
This report should be easy for a customer to understand, explaining complex issues simply and offering actionable recommendations.

Diagnostic Data: {{{diagnosticData}}}

Generate the report in the following structured JSON format:
`,
});

const automatedVehicleHealthReportFlow = ai.defineFlow(
  {
    name: 'automatedVehicleHealthReportFlow',
    inputSchema: AutomatedVehicleHealthReportInputSchema,
    outputSchema: AutomatedVehicleHealthReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
