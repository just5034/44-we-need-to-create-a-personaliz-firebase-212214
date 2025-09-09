import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import type { Property } from '@/lib/types';

interface MapViewProps {
  properties: Property[];
}

export default function MapView({ properties }: MapViewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-[hsl(var(--primary))]" />
          <span>Map View</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-video w-full overflow-hidden rounded-md">
          <Image
            src="https://picsum.photos/seed/map/800/600"
            alt="Map placeholder"
            fill
            className="object-cover"
            data-ai-hint="city map"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="text-center text-white p-4 bg-black/50 rounded-lg">
              <h3 className="font-bold">Interactive Map Coming Soon</h3>
              <p className="text-sm">
                {properties.length} propert{properties.length === 1 ? 'y' : 'ies'} in this view.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
