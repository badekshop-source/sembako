'use client';

import { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import type { Category, ProductFilters } from '@/types';

interface ProductFilterProps {
  categories: Category[];
  filters: ProductFilters;
  onFiltersChange: (filters: ProductFilters) => void;
  onReset?: () => void;
}

export function ProductFilter({
  categories,
  filters,
  onFiltersChange,
  onReset,
}: ProductFilterProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);

  const handleSearchChange = (value: string) => {
    onFiltersChange({ ...filters, search: value });
  };

  const handleCategoryChange = (categoryId: string) => {
    onFiltersChange({
      ...filters,
      category: filters.category === categoryId ? undefined : categoryId,
    });
  };

  const handlePriceRangeChange = (value: number | readonly number[]) => {
    const values = Array.isArray(value) ? value : [0, 1000000];
    setPriceRange([values[0], values[1]]);
    onFiltersChange({
      ...filters,
      minPrice: values[0] > 0 ? values[0] : undefined,
      maxPrice: values[1] < 1000000 ? values[1] : undefined,
    });
  };

  const handleSortChange = (value: string | null) => {
    if (value) {
      onFiltersChange({
        ...filters,
        sortBy: value as ProductFilters['sortBy'],
      });
    }
  };

  const handleReset = () => {
    setPriceRange([0, 1000000]);
    onReset?.();
  };

  const activeFiltersCount = [
    filters.category,
    filters.minPrice,
    filters.maxPrice,
    filters.search,
  ].filter(Boolean).length;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div className="space-y-2">
        <Label htmlFor="search">Cari Produk</Label>
        <div className="relative">
          <Input
            id="search"
            type="search"
            placeholder="Nama produk..."
            value={filters.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
          {filters.search && (
            <button
              onClick={() => handleSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-2">
        <Label>Kategori</Label>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.id}
                checked={filters.category === category.id}
                onCheckedChange={() => handleCategoryChange(category.id)}
              />
              <Label
                htmlFor={category.id}
                className="text-sm font-normal cursor-pointer"
              >
                {category.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Harga</Label>
          <button
            onClick={() => setPriceRange([0, 1000000])}
            className="text-xs text-primary hover:underline"
          >
            Reset
          </button>
        </div>
        <Slider
          min={0}
          max={1000000}
          step={10000}
          value={priceRange}
          onValueChange={handlePriceRangeChange}
          className="w-full"
        />
        <div className="flex items-center justify-between text-sm">
          <span>Rp {priceRange[0].toLocaleString('id-ID')}</span>
          <span>Rp {priceRange[1].toLocaleString('id-ID')}</span>
        </div>
      </div>

      {/* Sort By */}
      <div className="space-y-2">
        <Label htmlFor="sort">Urutkan</Label>
        <Select
          value={filters.sortBy || 'newest'}
          onValueChange={handleSortChange}
        >
          <SelectTrigger id="sort">
            <SelectValue placeholder="Pilih urutan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Terbaru</SelectItem>
            <SelectItem value="name">Nama (A-Z)</SelectItem>
            <SelectItem value="price_low">Harga Terendah</SelectItem>
            <SelectItem value="price_high">Harga Tertinggi</SelectItem>
            <SelectItem value="popularity">Populer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reset Button */}
      <Button
        variant="outline"
        className="w-full"
        onClick={handleReset}
      >
        Reset Filter
      </Button>
    </div>
  );

  return (
    <>
      {/* Desktop Filter */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Filter</h2>
            {activeFiltersCount > 0 && (
              <span className="ml-2 bg-secondary text-secondary-foreground rounded-full px-2 py-0.5 text-xs font-medium">
                {activeFiltersCount}
              </span>
            )}
          </div>
          <FilterContent />
        </div>
      </aside>

      {/* Mobile Filter */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetTrigger>
          <Button variant="outline" className="lg:hidden">
            <Filter className="h-4 w-4 mr-2" />
            Filter
            {activeFiltersCount > 0 && (
              <span className="ml-2 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
                {activeFiltersCount}
              </span>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-full max-w-sm overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Filter Produk</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <FilterContent />
          </div>
          <SheetFooter>
            <SheetClose>
              <Button className="w-full">Tutup</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
