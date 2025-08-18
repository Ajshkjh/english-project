'use server';

/**
 * @fileOverview A flow to randomize a list of questions.
 *
 * - randomizeQuestions - A function that randomizes the order of questions.
 * - RandomizeQuestionsInput - The input type for the randomizeQuestions function.
 * - RandomizeQuestionsOutput - The return type for the randomizeQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RandomizeQuestionsInputSchema = z.array(z.string()).describe('An array of questions to randomize.');
export type RandomizeQuestionsInput = z.infer<typeof RandomizeQuestionsInputSchema>;

const RandomizeQuestionsOutputSchema = z.array(z.string()).describe('The array of questions in a randomized order.');
export type RandomizeQuestionsOutput = z.infer<typeof RandomizeQuestionsOutputSchema>;

export async function randomizeQuestions(input: RandomizeQuestionsInput): Promise<RandomizeQuestionsOutput> {
  return randomizeQuestionsFlow(input);
}

const randomizeQuestionsFlow = ai.defineFlow({
  name: 'randomizeQuestionsFlow',
  inputSchema: RandomizeQuestionsInputSchema,
  outputSchema: RandomizeQuestionsOutputSchema,
}, async (input) => {
  // Create a copy of the input array to avoid modifying the original.
  const questions = [...input];

  // Use the Fisher-Yates shuffle algorithm to randomize the array.
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }

  return questions;
});