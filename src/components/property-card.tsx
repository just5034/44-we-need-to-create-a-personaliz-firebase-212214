import Image from 'next/image';
import type { Property } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, BedDouble, Bath, Ruler } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onViewProperty: (id: string) => void;
}

export default function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  onViewProperty,
}: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card
      className="overflow-hidden transition-all hover:shadow-lg"
      onClick={() => onViewProperty(property.id)}
    >
      <CardHeader className="p-0 relative">
        <Image
          src={property.imageUrl}
          alt={`Image of ${property.address}`}
          width={600}
          height={400}
          className="w-full h-auto aspect-[3/2] object-cover"
          data-ai-hint="house exterior"
        />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-3 right-3 rounded-full h-9 w-9"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(property.id);
          }}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={cn(
              'h-5 w-5',
              isFavorite ? 'text-red-500 fill-red-500' : 'text-muted-foreground'
            )}
          />
        </Button>
      </CardHeader>
      <CardContent className="p-4 space-y-2">
        <CardTitle className="text-xl font-bold truncate">{property.address}</CardTitle>
        <p className="text-2xl font-semibold text-[hsl(var(--primary))]">{formatPrice(property.price)}</p>
        <div className="flex items-center text-muted-foreground text-sm space-x-4">
          <div className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4" />
            <span>{property.bedrooms} beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="h-4 w-4" />
            <span>{property.bathrooms} baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Ruler className="h-4 w-4" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-accent-foreground">View Details</Button>
      </CardFooter>
    </Card>
  );
}
