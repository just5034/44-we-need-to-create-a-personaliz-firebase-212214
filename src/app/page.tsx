'use client';

import { useState, useMemo, useCallback } from 'react';
import { properties as allProperties } from '@/lib/properties';
import type { Property } from '@/lib/types';
import { useLocalStorage } from '@/hooks/use-local-storage';

import Header from '@/components/header';
import PropertyFilters from '@/components/property-filters';
import PropertyList from '@/components/property-list';
import MapView from '@/components/map-view';
import Recommendations from '@/components/recommendations';

export default function Home() {
  const [filters, setFilters] = useState({
    location: '',
    type: 'all',
    price: 'all',
    bedrooms: 'all',
    bathrooms: 'all',
    showFavorites: false,
  });

  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>('favorite_properties', []);
  const [viewedIds, setViewedIds] = useLocalStorage<string[]>('viewed_properties', []);

  const handleFilterChange = (filterName: string, value: string | boolean) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const resetFilters = () => {
    setFilters({
      location: '',
      type: 'all',
      price: 'all',
      bedrooms: 'all',
      bathrooms: 'all',
      showFavorites: false,
    });
  };

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  }, [setFavoriteIds]);

  const handleViewProperty = useCallback((id: string) => {
    setViewedIds(prev => (prev.includes(id) ? prev : [...prev, id]));
  }, [setViewedIds]);

  const filteredProperties = useMemo(() => {
    return allProperties.filter(property => {
      const { location, type, price, bedrooms, bathrooms, showFavorites } = filters;

      if (showFavorites && !favoriteIds.includes(property.id)) {
        return false;
      }
      if (location && !property.address.toLowerCase().includes(location.toLowerCase())) {
        return false;
      }
      if (type !== 'all' && property.type !== type) {
        return false;
      }
      if (price !== 'all') {
        const [min, max] = price.split('-').map(Number);
        if (property.price < min || (max && property.price > max)) {
          return false;
        }
      }
      if (bedrooms !== 'all' && property.bedrooms < Number(bedrooms.replace('+', ''))) {
        return false;
      }
      if (bathrooms !== 'all' && property.bathrooms < Number(bathrooms.replace('+', ''))) {
        return false;
      }
      return true;
    });
  }, [filters, favoriteIds]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 px-4 py-6 md:px-6">
        <div className="mx-auto max-w-screen-2xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 xl:col-span-9">
              <PropertyFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={resetFilters}
                favoriteCount={favoriteIds.length}
              />
              <PropertyList
                properties={filteredProperties}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
                onViewProperty={handleViewProperty}
              />
            </div>
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="sticky top-6 space-y-8">
                <MapView properties={filteredProperties} />
                <Recommendations
                  viewedProperties={viewedIds}
                  favoritedProperties={favoriteIds}
                />
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
