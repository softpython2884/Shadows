'use server';
/**
 * @fileOverview Summarizes a forum thread using GenAI to extract key information and hidden clues.
 *
 * - summarizeForumThread - A function that handles the summarization process.
 * - SummarizeForumThreadInput - The input type for the summarizeForumThread function.
 * - SummarizeForumThreadOutput - The return type for the summarizeForumThread function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeForumThreadInputSchema = z.object({
  threadText: z.string().describe('The complete text content of the forum thread to summarize.'),
});
export type SummarizeForumThreadInput = z.infer<typeof SummarizeForumThreadInputSchema>;

const SummarizeForumThreadOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the key information and clues in the forum thread.'),
});
export type SummarizeForumThreadOutput = z.infer<typeof SummarizeForumThreadOutputSchema>;

export async function summarizeForumThread(input: SummarizeForumThreadInput): Promise<SummarizeForumThreadOutput> {
  return summarizeForumThreadFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeForumThreadPrompt',
  input: {schema: SummarizeForumThreadInputSchema},
  output: {schema: SummarizeForumThreadOutputSchema},
  prompt: `You are an AI assistant designed to summarize forum threads for hackers seeking key information and hidden clues.

  Given the following forum thread text, provide a concise summary that extracts the most important details, potential vulnerabilities, and actionable intelligence. Focus on information that would be valuable to a cybersecurity professional or a player in a hacking simulation.

  Forum Thread Text: {{{threadText}}}

  Summary:`, // Keep as a single line for improved readability
});

const summarizeForumThreadFlow = ai.defineFlow(
  {
    name: 'summarizeForumThreadFlow',
    inputSchema: SummarizeForumThreadInputSchema,
    outputSchema: SummarizeForumThreadOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
