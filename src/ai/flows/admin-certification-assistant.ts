'use server';
/**
 * @fileOverview An AI-assisted tool for Admin (OSAMB Officer) to evaluate harvest and processing records
 * against agricultural standards, providing insights and recommendations for certification.
 *
 * - adminCertificationAssistant - A function that handles the certification assistant process.
 * - AdminCertificationAssistantInput - The input type for the adminCertificationAssistant function.
 * - AdminCertificationAssistantOutput - The return type for the adminCertificationAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AdminCertificationAssistantInputSchema = z.object({
  harvestDetails: z.object({
    cropName: z.string().describe('The name of the crop (e.g., "Wheat", "Rice").'),
    quantityKg: z.number().positive().describe('The quantity of the harvest in kilograms.'),
    farmLocation: z.string().describe('The geographical location of the farm.'),
    harvestDate: z.string().datetime().describe('The date when the harvest occurred (ISO 8601 format).'),
    qualityGrade: z.string().describe('The initial quality grade assigned to the harvest (e.g., "Grade A", "Standard").'),
  }).describe('Details about the harvested produce.'),
  processingRecords: z.string().describe('A detailed description of the processing steps and conditions (e.g., "Washed and dried, stored at 10°C", "Processed into flour").'),
  agriculturalStandards: z.string().describe('The agricultural standards or certification requirements to evaluate against. This should be a comprehensive text detailing the criteria.'),
});
export type AdminCertificationAssistantInput = z.infer<typeof AdminCertificationAssistantInputSchema>;

const AdminCertificationAssistantOutputSchema = z.object({
  recommendation: z.union([
    z.literal('approve'),
    z.literal('reject'),
  ]).describe('The recommendation for certification: "approve" or "reject".'),
  insights: z.string().describe('Detailed insights and analysis of how the harvest and processing records align with or deviate from the specified agricultural standards.'),
  rationale: z.string().describe('A clear justification for the recommendation, highlighting key compliant or non-compliant aspects.'),
});
export type AdminCertificationAssistantOutput = z.infer<typeof AdminCertificationAssistantOutputSchema>;

export async function adminCertificationAssistant(input: AdminCertificationAssistantInput): Promise<AdminCertificationAssistantOutput> {
  return adminCertificationAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminCertificationAssistantPrompt',
  input: { schema: AdminCertificationAssistantInputSchema },
  output: { schema: AdminCertificationAssistantOutputSchema },
  prompt: `You are an expert agricultural standards compliance officer. Your task is to evaluate agricultural produce for certification based on provided harvest details, processing records, and official agricultural standards.

Carefully analyze the following information:

Harvest Details:
- Crop Name: {{{harvestDetails.cropName}}}
- Quantity (kg): {{{harvestDetails.quantityKg}}}
- Farm Location: {{{harvestDetails.farmLocation}}}
- Harvest Date: {{{harvestDetails.harvestDate}}}
- Quality Grade: {{{harvestDetails.qualityGrade}}}

Processing Records:
{{{processingRecords}}}

Agricultural Standards/Certification Requirements:
{{{agriculturalStandards}}}

Based on your expertise, provide:
1.  Detailed insights on how the harvest details and processing records align with or deviate from the specified agricultural standards. Identify any strengths, weaknesses, or areas of concern.
2.  A clear recommendation: 'approve' or 'reject' for certification.
3.  A comprehensive rationale explaining your recommendation, referencing specific points from the harvest details, processing records, and the agricultural standards.

Ensure your output strictly adheres to the JSON schema provided.`,
});

const adminCertificationAssistantFlow = ai.defineFlow(
  {
    name: 'adminCertificationAssistantFlow',
    inputSchema: AdminCertificationAssistantInputSchema,
    outputSchema: AdminCertificationAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('No output received from the prompt.');
    }
    return output;
  }
);
