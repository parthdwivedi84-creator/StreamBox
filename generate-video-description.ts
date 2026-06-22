'use server';

/**
 * @fileOverview An AI agent that generates a concise video description with relevant hashtags.
 *
 * - generateVideoDescription - A function that generates a video description.
 * - GenerateVideoDescriptionInput - The input type for the generateVideoDescription function.
 * - GenerateVideoDescriptionOutput - The return type for the generateVideoDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVideoDescriptionInputSchema = z.object({
  videoTitle: z.string().describe('The title of the video.'),
  videoContentSummary: z
    .string()
    .describe('A summary of the content of the video.'),
  keywords: z.string().describe('Keywords related to the video content.'),
});
export type GenerateVideoDescriptionInput = z.infer<
  typeof GenerateVideoDescriptionInputSchema
>;

const GenerateVideoDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('A concise video description with relevant hashtags.'),
});
export type GenerateVideoDescriptionOutput = z.infer<
  typeof GenerateVideoDescriptionOutputSchema
>;

export async function generateVideoDescription(
  input: GenerateVideoDescriptionInput
): Promise<GenerateVideoDescriptionOutput> {
  return generateVideoDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVideoDescriptionPrompt',
  input: {schema: GenerateVideoDescriptionInputSchema},
  output: {schema: GenerateVideoDescriptionOutputSchema},
  prompt: `You are an expert in creating engaging video descriptions.

  Based on the video title, content summary, and keywords, generate a concise and captivating video description that will attract viewers and improve discoverability.

  Incorporate relevant hashtags to further enhance the video's reach.

  Title: {{{videoTitle}}}
  Summary: {{{videoContentSummary}}}
  Keywords: {{{keywords}}}

  Description:`,
});

const generateVideoDescriptionFlow = ai.defineFlow(
  {
    name: 'generateVideoDescriptionFlow',
    inputSchema: GenerateVideoDescriptionInputSchema,
    outputSchema: GenerateVideoDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
