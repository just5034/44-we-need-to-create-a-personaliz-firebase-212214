import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface PropertyFiltersProps {
  filters: {
    location: string;
    type: string;
    price: string;
    bedrooms: string;
    bathrooms: string;
    showFavorites: boolean;
  };
  onFilterChange: (filterName: string, value: string | boolean) => void;
  onResetFilters: () => void;
  favoriteCount: number;
}

export default function PropertyFilters({
  filters,
  onFilterChange,
  onResetFilters,
  favoriteCount,
}: PropertyFiltersProps) {
  const handleSelectChange = (name: string) => (value: string) => {
    onFilterChange(name, value);
  };
  
  const hasActiveFilters = filters.location || filters.type !== 'all' || filters.price !== 'all' || filters.bedrooms !== 'all' || filters.bathrooms !== 'all';

  return (
    <div className="mb-6 space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search by address or location..."
          className="pl-10"
          value={filters.location}
          onChange={e => onFilterChange('location', e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Select value={filters.type} onValueChange={handleSelectChange('type')}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="House">House</SelectItem>
            <SelectItem value="Apartment">Apartment</SelectItem>
            <SelectItem value="Condo">Condo</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.price} onValueChange={handleSelectChange('price')}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Price</SelectItem>
            <SelectItem value="0-500000">$0 - $500,000</SelectItem>
            <SelectItem value="500000-1000000">$500,000 - $1M</SelectItem>
            <SelectItem value="1000000-2000000">$1M - $2M</SelectItem>
            <SelectItem value="2000000-99999999">$2M+</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.bedrooms} onValueChange={handleSelectChange('bedrooms')}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Bedrooms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Bedrooms</SelectItem>
            <SelectItem value="1">1+</SelectItem>
            <SelectItem value="2">2+</SelectItem>
            <SelectItem value="3">3+</SelectItem>
            <SelectItem value="4">4+</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.bathrooms} onValueChange={handleSelectChange('bathrooms')}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Bathrooms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Bathrooms</SelectItem>
            <SelectItem value="1">1+</SelectItem>
            <SelectItem value="2">2+</SelectItem>
            <SelectItem value="3">3+</SelectItem>
            <SelectItem value="4">4+</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center space-x-2">
            <Switch
                id="show-favorites"
                checked={filters.showFavorites}
                onCheckedChange={(checked) => onFilterChange('showFavorites', checked)}
            />
            <Label htmlFor="show-favorites" className="flex items-center">
                <Heart className="mr-2 h-4 w-4 text-red-500"/>
                My Favorites ({favoriteCount})
            </Label>
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" onClick={onResetFilters}>
            <X className="mr-2 h-4 w-4" />
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}
