'use server';

import { generateFinancialSummary } from '@/ai/flows/generate-financial-summary';
import type { GenerateFinancialSummaryInput } from '@/ai/flows/generate-financial-summary';

export async function getFinancialSummaryAction(
  input: GenerateFinancialSummaryInput
) {
  try {
    const result = await generateFinancialSummary(input);
    return { success: true, summary: result.summary };
  } catch (error) {
    console.error('Error generating financial summary:', error);
    return { success: false, error: 'Failed to generate summary. Please try again.' };
  }
}
