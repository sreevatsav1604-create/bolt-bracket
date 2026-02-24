import React from 'react';
import { ExternalLink, Package, Truck, ThumbsUp, Star, Plus } from 'lucide-react';
import { ProductData } from '../lib/gemini';

interface ProductCardProps {
  product: ProductData;
  onAddToComparison?: (product: ProductData) => void;
  isInComparison?: boolean;
}

export function ProductCard({ product, onAddToComparison, isInComparison }: ProductCardProps) {
  const lowestPrice = product.retailers.length > 0 
    ? Math.min(...product.retailers.map(r => r.price))
    : product.price;
  const fastestDelivery = product.retailers.length > 0
    ? Math.min(...product.retailers.map(r => r.deliveryDays))
    : 2;
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all group relative">
      <div className="aspect-square overflow-hidden relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {savings > 0 && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            Save ${savings.toFixed(2)}
          </div>
        )}
        
        {/* Add to Comparison Button */}
        {onAddToComparison && (
          <button
            onClick={() => onAddToComparison(product)}
            disabled={isInComparison}
            className={`absolute top-3 left-3 p-2 rounded-full transition-all ${
              isInComparison 
                ? 'bg-green-500 text-white' 
                : 'bg-white/80 hover:bg-white text-gray-700'
            }`}
            title={isInComparison ? 'Added to comparison' : 'Add to comparison'}
          >
            <Plus className="h-4 w-4" />
          </button>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 flex-1">{product.name}</h3>
        </div>
        <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        
        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm font-medium">{product.rating}</span>
          </div>
          <span className="text-sm text-gray-500">({product.reviewCount})</span>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Best Price</span>
            <div className="text-right">
              <span className="font-semibold text-green-600 text-lg">${lowestPrice.toFixed(2)}</span>
              {product.originalPrice && (
                <div className="text-sm text-gray-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Fastest Delivery</span>
            <span className="flex items-center gap-1 text-indigo-600">
              <Truck className="h-4 w-4" />
              {fastestDelivery} day{fastestDelivery > 1 ? 's' : ''}
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {product.retailers.slice(0, 2).map((retailer) => (
            <a
              key={retailer.name}
              href={retailer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <img src={retailer.logo} alt={retailer.name} className="h-5 w-5" />
                <span className="font-medium">{retailer.name}</span>
                {retailer.price === lowestPrice && (
                  <span className="flex items-center gap-1 text-xs text-green-600">
                    <ThumbsUp className="h-3 w-3" />
                    Best Price
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-4">
                <span className="font-semibold">${retailer.price.toFixed(2)}</span>
                {retailer.inStock ? (
                  <Package className="h-4 w-4 text-green-600" />
                ) : (
                  <span className="text-xs text-red-500">Out of stock</span>
                )}
                <ExternalLink className="h-4 w-4 text-gray-400" />
              </div>
            </a>
          ))}
        </div>
        
        {product.retailers.length > 2 && (
          <div className="mt-2 text-center">
            <span className="text-sm text-gray-500">
              +{product.retailers.length - 2} more retailers
            </span>
          </div>
        )}
      </div>
    </div>
  );
}