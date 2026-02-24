import React from 'react';
import { Sparkles } from 'lucide-react';
import { ProductData } from '../lib/gemini';
import { ProductCard } from './ProductCard';

interface RecommendedProductsProps {
  products: ProductData[];
  title?: string;
  onAddToComparison?: (product: ProductData) => void;
  comparisonProducts?: ProductData[];
}

export function RecommendedProducts({ 
  products, 
  title = "Recommended for You",
  onAddToComparison,
  comparisonProducts = []
}: RecommendedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section className="mt-16">
      <div className="flex items-center gap-3 mb-8">
        <Sparkles className="h-8 w-8 text-yellow-500" />
        <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product}
            onAddToComparison={onAddToComparison}
            isInComparison={comparisonProducts.some(p => p.id === product.id)}
          />
        ))}
      </div>
    </section>
  );
}