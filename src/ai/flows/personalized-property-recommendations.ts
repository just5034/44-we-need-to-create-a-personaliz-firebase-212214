// src/ai/flows/personalized-property-recommendations.ts
'use server';

/**
 * @fileOverview Provides personalized property recommendations based on user history.
 *
 * - getPersonalizedRecommendations - A function that generates property recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  viewedProperties: z
    .array(z.string())
    .describe('Array of IDs of properties the user has viewed.'),
  favoritedProperties: z
    .array(z.string())
    .describe('Array of IDs of properties the user has favorited.'),
  preferredLocations: z
    .array(z.string())
    .optional()
    .describe('Array of locations the user prefers.'),
  desiredFeatures: z
    .array(z.string())
    .optional()
    .describe('Array of features the user desires in a property.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendedProperties: z
    .array(z.string())
    .describe('Array of IDs of recommended properties.'),
  reasoning: z
    .string()
    .optional()
    .describe('Explanation of why these properties were recommended.'),
});
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are a real estate expert providing personalized property recommendations to homebuyers.

  Based on the user's past behavior, including viewed properties, favorited properties, preferred locations, and desired features, recommend other listings that align with their interests.

  Viewed Properties: {{#if viewedProperties}}{{{viewedProperties}}}{{else}}None{{/if}}
  Favorited Properties: {{#if favoritedProperties}}{{{favoritedProperties}}}{{else}}None{{/if}}
  Preferred Locations: {{#if preferredLocations}}{{{preferredLocations}}}{{else}}Any{{/if}}
  Desired Features: {{#if desiredFeatures}}{{{desiredFeatures}}}{{else}}Any{{/if}}

  Provide the recommendations as a list of property IDs and a short explanation of why these properties were recommended.
  Ensure that the recommended properties are distinct from the viewed and favorited properties.
  Output only a JSON formatted like:
  {
    "recommendedProperties": ["property_id_1", "property_id_2", ...],
    "reasoning": "Explanation of why these properties were recommended."
  }
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
