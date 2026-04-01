'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';

export function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('price_min') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('price_max') || '');
  const [beds, setBeds] = useState(searchParams.get('beds') || '');
  const [baths, setBaths] = useState(searchParams.get('baths') || '');
  const [propertyType, setPropertyType] = useState(searchParams.get('propertyType') || '');

  const applyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (minPrice) params.set('price_min', minPrice);
    if (maxPrice) params.set('price_max', maxPrice);
    if (beds) params.set('beds', beds);
    if (baths) params.set('baths', baths);
    if (propertyType) params.set('propertyType', propertyType);
    
    router.push(`/listings?${params.toString()}`);
  };

  const clearFilters = () => {
    setKeyword('');
    setMinPrice('');
    setMaxPrice('');
    setBeds('');
    setBaths('');
    setPropertyType('');
    router.push('/listings');
  };

  return (
    <form onSubmit={applyFilters} className="space-y-6">
      <div className="space-y-2 relative">
        <Label htmlFor="keyword" className="sr-only">Search Keyword</Label>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
          <Input
            id="keyword"
            className="pl-9 h-11 bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 focus-visible:ring-indigo-500 rounded-xl"
            placeholder="Suburb or property title..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
      </div>
      
      <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center gap-2 mb-2 text-neutral-800 dark:text-neutral-200 font-semibold">
          <SlidersHorizontal className="h-4 w-4 text-indigo-500" />
          <h3>Price Range</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="price_min" className="text-xs text-neutral-500 uppercase">Min ($)</Label>
            <Input id="price_min" type="number" placeholder="0" className="h-10 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="price_max" className="text-xs text-neutral-500 uppercase">Max ($)</Label>
            <Input id="price_max" type="number" placeholder="Any" className="h-10 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="beds" className="text-xs text-neutral-500 uppercase">Beds</Label>
            <Input id="beds" type="number" placeholder="Any" className="h-10 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700" value={beds} onChange={e => setBeds(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="baths" className="text-xs text-neutral-500 uppercase">Baths</Label>
            <Input id="baths" type="number" placeholder="Any" className="h-10 rounded-lg bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700" value={baths} onChange={e => setBaths(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
        <div className="space-y-1.5">
          <Label htmlFor="propertyType" className="text-xs text-neutral-500 uppercase">Property Type</Label>
          <select 
            id="propertyType"
            className="flex h-10 w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            value={propertyType}
            onChange={e => setPropertyType(e.target.value)}
          >
            <option value="">All Types</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
            <option value="Townhouse">Townhouse</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col space-y-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-11 text-sm font-bold shadow-md shadow-indigo-200 dark:shadow-none transition-all duration-200">
          Apply Filters
        </button>
        <button type="button" onClick={clearFilters} className="w-full bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-xl h-10 text-sm font-semibold transition-colors duration-200">
          Reset All
        </button>
      </div>
    </form>
  );
}
