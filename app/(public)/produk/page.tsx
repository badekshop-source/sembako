'use client';

import { useState, useEffect } from 'react';
import { ProductGrid } from '@/components/products/ProductGrid';
import { ProductFilter } from '@/components/products/ProductFilter';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import type { Product, Category, ProductFilters } from '@/types';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<ProductFilters>({});

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [filters]);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.minPrice) queryParams.append('minPrice', filters.minPrice.toString());
      if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice.toString());
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.sortBy) queryParams.append('sortBy', filters.sortBy);
      if (filters.page) queryParams.append('page', filters.page.toString());
      if (filters.limit) queryParams.append('limit', filters.limit.toString());

      const response = await fetch(`/api/products?${queryParams}`);
      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      setCategories(data.categories || []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      setCategories([]);
    }
  };

  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({});
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Produk</h1>
        <p className="text-muted-foreground">
          Temukan berbagai kebutuhan pokok terbaik dengan harga terjangkau
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filter Sidebar */}
        <ProductFilter
          categories={categories}
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onReset={handleResetFilters}
        />

        {/* Products Grid */}
        <div className="flex-1">
          {/* Active Filters (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 mb-4">
            <span className="text-sm text-muted-foreground">Urutkan:</span>
            <select
              value={filters.sortBy || 'newest'}
              onChange={(e) => handleFiltersChange({ ...filters, sortBy: e.target.value as any })}
              className="text-sm bg-transparent border rounded-md px-2 py-1"
            >
              <option value="newest">Terbaru</option>
              <option value="name">Nama (A-Z)</option>
              <option value="price_low">Harga Terendah</option>
              <option value="price_high">Harga Tertinggi</option>
              <option value="popularity">Populer</option>
            </select>
          </div>

          <ProductGrid
            products={products}
            isLoading={isLoading}
          />

          {/* Load More Button */}
          {!isLoading && products.length > 0 && (
            <div className="flex justify-center mt-8">
              <Button variant="outline">
                Muat Lebih Banyak
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
