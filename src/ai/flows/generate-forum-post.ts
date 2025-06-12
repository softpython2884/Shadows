'use server';

/**
 * @fileOverview Generates realistic-sounding forum posts for players to blend in and gather information.
 *
 * - generateForumPost - A function that generates a forum post.
 * - GenerateForumPostInput - The input type for the generateForumPost function.
 * - GenerateForumPostOutput - The return type for the generateForumPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateForumPostInputSchema = z.object({
  topic: z.string().describe('The topic of the forum post.'),
  context: z.string().describe('Additional context for the post, e.g., recent events or discussions.'),
  tone: z.string().describe('The desired tone of the post (e.g., informative, humorous, skeptical).'),
});

export type GenerateForumPostInput = z.infer<typeof GenerateForumPostInputSchema>;

const GenerateForumPostOutputSchema = z.object({
  post: z.string().describe('The generated forum post.'),
});

export type GenerateForumPostOutput = z.infer<typeof GenerateForumPostOutputSchema>;

export async function generateForumPost(input: GenerateForumPostInput): Promise<GenerateForumPostOutput> {
  return generateForumPostFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateForumPostPrompt',
  input: {schema: GenerateForumPostInputSchema},
  output: {schema: GenerateForumPostOutputSchema},
  prompt: `You are a forum user. Generate a realistic-sounding forum post based on the following information:

Topic: {{{topic}}}
Context: {{{context}}}
Tone: {{{tone}}}

Post:`,
});

const generateForumPostFlow = ai.defineFlow(
  {
    name: 'generateForumPostFlow',
    inputSchema: GenerateForumPostInputSchema,
    outputSchema: GenerateForumPostOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
