import React from 'react';
import { X, Star, Check, AlertCircle, ExternalLink } from 'lucide-react';
import { ProductData } from '../lib/gemini';

interface ProductComparisonProps {
  products: ProductData[];
  onClose: () => void;
  onRemoveProduct: (productId: string) => void;
}

export function ProductComparison({ products, onClose, onRemoveProduct }: ProductComparisonProps) {
  if (products.length === 0) return null;

  const allSpecs = Array.from(
    new Set(products.flatMap(p => Object.keys(p.specifications)))
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold">Product Comparison</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="overflow-auto max-h-[calc(90vh-80px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {products.map((product) => (
              <div key={product.id} className="bg-gray-50 rounded-lg p-4 relative">
                <button
                  onClick={() => onRemoveProduct(product.id)}
                  className="absolute top-2 right-2 p-1 bg-red-100 hover:bg-red-200 rounded-full transition-colors"
                >
                  <X className="h-4 w-4 text-red-600" />
                </button>

                {/* Product Image */}
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />

                {/* Product Info */}
                <h3 className="font-semibold text-lg mb-2 pr-8">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{product.brand}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium">{product.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({product.reviewCount} reviews)</span>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-green-600">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                  {product.originalPrice && (
                    <span className="text-sm text-green-600">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  )}
                </div>

                {/* Availability */}
                <div className="flex items-center gap-2 mb-4">
                  {product.availability === 'in-stock' ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-red-600" />
                  )}
                  <span className={`text-sm ${
                    product.availability === 'in-stock' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {product.availability === 'in-stock' ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                {/* Specifications */}
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Specifications</h4>
                  <div className="space-y-1">
                    {allSpecs.map(spec => (
                      <div key={spec} className="flex justify-between text-sm">
                        <span className="text-gray-600">{spec}:</span>
                        <span className="font-medium">
                          {product.specifications[spec] || 'N/A'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Key Features</h4>
                  <ul className="space-y-1">
                    {product.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                        <Check className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pros & Cons */}
                <div className="mb-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-green-600 mb-1">Pros</h5>
                      <ul className="space-y-1">
                        {product.pros.slice(0, 2).map((pro, index) => (
                          <li key={index} className="text-xs text-gray-600">+ {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-red-600 mb-1">Cons</h5>
                      <ul className="space-y-1">
                        {product.cons.slice(0, 2).map((con, index) => (
                          <li key={index} className="text-xs text-gray-600">- {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Best Retailer */}
                <div className="border-t pt-3">
                  <h5 className="font-medium mb-2">Best Price</h5>
                  {product.retailers.length > 0 && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img 
                          src={product.retailers[0].logo} 
                          alt={product.retailers[0].name}
                          className="h-5 w-5"
                        />
                        <span className="text-sm">{product.retailers[0].name}</span>
                      </div>
                      <a
                        href={product.retailers[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-sm"
                      >
                        View Deal
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}