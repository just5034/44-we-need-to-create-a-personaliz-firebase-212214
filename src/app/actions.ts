'use server';

import { getPersonalizedRecommendations } from '@/ai/flows/personalized-property-recommendations';
import type { PersonalizedRecommendationsInput } from '@/ai/flows/personalized-property-recommendations';
import { properties } from '@/lib/properties';
import type { Property } from '@/lib/types';

interface RecommendationsResult {
  properties: Property[];
  reasoning: string;
  error: string | null;
}

export async function fetchRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<RecommendationsResult> {
  try {
    const result = await getPersonalizedRecommendations(input);

    if (!result || !result.recommendedProperties) {
      throw new Error('Invalid response from AI');
    }

    const recommendedProperties = properties.filter(p =>
      result.recommendedProperties.includes(p.id)
    );

    return {
      properties: recommendedProperties,
      reasoning: result.reasoning ?? 'No reasoning provided.',
      error: null,
    };
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    return {
      properties: [],
      reasoning: '',
      error: 'Failed to get recommendations. Please try again.',
    };
  }
}
