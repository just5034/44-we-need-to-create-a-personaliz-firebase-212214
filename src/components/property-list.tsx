import type { Property } from '@/lib/types';
import PropertyCard from './property-card';

interface PropertyListProps {
  properties: Property[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onViewProperty: (id: string) => void;
}

export default function PropertyList({
  properties,
  favoriteIds,
  onToggleFavorite,
  onViewProperty,
}: PropertyListProps) {
  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center">
        <h3 className="text-xl font-semibold tracking-tight">No properties found</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Try adjusting your search filters to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {properties.map(property => (
        <PropertyCard
          key={property.id}
          property={property}
          isFavorite={favoriteIds.includes(property.id)}
          onToggleFavorite={onToggleFavorite}
          onViewProperty={onViewProperty}
        />
      ))}
    </div>
  );
}
