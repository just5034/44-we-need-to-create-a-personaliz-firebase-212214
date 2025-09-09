'use client';

import { useState } from 'react';
import { BrainCircuit } from 'lucide-react';
import { fetchRecommendations } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { Property } from '@/lib/types';
import PropertyCard from './property-card';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';

interface RecommendationsProps {
  viewedProperties: string[];
  favoritedProperties: string[];
}

export default function Recommendations({
  viewedProperties,
  favoritedProperties,
}: RecommendationsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Property[]>([]);
  const [reasoning, setReasoning] = useState('');
  const { toast } = useToast();

  const handleFetchRecommendations = async () => {
    setIsLoading(true);
    setRecommendations([]);
    setReasoning('');

    const result = await fetchRecommendations({
      viewedProperties,
      favoritedProperties,
    });

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else {
      setRecommendations(result.properties);
      setReasoning(result.reasoning);
    }
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-[hsl(var(--accent))]" />
          For You
        </CardTitle>
        <CardDescription>
          Get personalized recommendations based on your activity.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Dialog>
          <DialogTrigger asChild>
            <Button
              className="w-full bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-accent-foreground"
              onClick={handleFetchRecommendations}
              disabled={isLoading || (viewedProperties.length === 0 && favoritedProperties.length === 0)}
            >
              {isLoading ? 'Analyzing...' : 'Generate Recommendations'}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Your Personalized Recommendations</DialogTitle>
            </DialogHeader>
            {isLoading && (
              <div className="space-y-4">
                <Skeleton className="h-4 w-3/4" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Skeleton className="h-80 w-full" />
                    <Skeleton className="h-80 w-full" />
                </div>
              </div>
            )}
            {!isLoading && recommendations.length > 0 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground italic p-4 bg-muted rounded-md">{reasoning}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recommendations.map(prop => (
                    <PropertyCard
                      key={prop.id}
                      property={prop}
                      isFavorite={favoritedProperties.includes(prop.id)}
                      onToggleFavorite={() => {}}
                      onViewProperty={() => {}}
                    />
                  ))}
                </div>
              </div>
            )}
            {!isLoading && recommendations.length === 0 && !reasoning && (
                 <div className="flex flex-col items-center justify-center p-12 text-center">
                    <h3 className="text-xl font-semibold tracking-tight">No recommendations yet</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Your recommendations will appear here.
                    </p>
                 </div>
            )}
          </DialogContent>
        </Dialog>
         {(viewedProperties.length === 0 && favoritedProperties.length === 0) && (
            <p className="text-xs text-muted-foreground text-center mt-2">
                View or favorite some properties to get started.
            </p>
        )}
      </CardContent>
    </Card>
  );
}
