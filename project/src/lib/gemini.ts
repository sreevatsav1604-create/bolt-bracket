import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Check if we have a valid Gemini API key
export const hasValidGeminiConfig = () => {
  return API_KEY && API_KEY.length > 10;
};

// Initialize Gemini AI
const genAI = hasValidGeminiConfig() ? new GoogleGenerativeAI(API_KEY!) : null;

export interface ProductData {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  brand: string;
  category: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  specifications: Record<string, string>;
  features: string[];
  pros: string[];
  cons: string[];
  availability: 'in-stock' | 'out-of-stock' | 'limited';
  retailers: Array<{
    name: string;
    price: number;
    url: string;
    logo: string;
    deliveryDays: number;
    inStock: boolean;
  }>;
}

export class GeminiProductService {
  private model = genAI?.getGenerativeModel({ model: 'gemini-1.5-flash' });

  async generateProducts(category: string, count: number = 12): Promise<ProductData[]> {
    if (!this.model) {
      console.warn('Gemini API not configured, using mock data');
      return this.getMockProducts(category, count);
    }

    try {
      const prompt = `You are a real-time product search engine that finds ACTUAL products currently available for purchase online. Search the internet for ${count} REAL products in the "${category}" category that are:

1. Currently available for purchase on major retailers (Amazon, Best Buy, Walmart, Target, etc.)
2. Have real product names, brands, and current market prices
3. Are popular, well-reviewed products that customers actually buy
4. Include accurate specifications and features

For each product, provide:
- EXACT product name as it appears on retailer websites
- REAL brand name
- CURRENT market price (check multiple retailers for accuracy)
- Detailed product description with actual specifications
- Real customer ratings and review counts
- Multiple retailer options with different prices and availability
- High-quality product images from Unsplash that match the actual product

CRITICAL: Generate ONLY products that actually exist and are currently for sale. Use real product names, brands, and current pricing.

Return as valid JSON array:
[
  {
    "id": "real-${category}-{index}",
    "name": "EXACT REAL PRODUCT NAME",
    "description": "Detailed description with real specifications",
    "price": 299.99,
    "originalPrice": 349.99,
    "brand": "REAL BRAND NAME",
    "category": "${category}",
    "rating": 4.5,
    "reviewCount": 1250,
    "imageUrl": "https://images.unsplash.com/photo-relevant-to-actual-product?w=500&h=500&fit=crop",
    "specifications": {
      "Real Spec 1": "Actual Value",
      "Real Spec 2": "Actual Value"
    },
    "features": ["Real Feature 1", "Real Feature 2"],
    "pros": ["Actual Pro 1", "Actual Pro 2"],
    "cons": ["Actual Con 1", "Actual Con 2"],
    "availability": "in-stock",
    "retailers": [
      {
        "name": "Amazon",
        "price": 299.99,
        "url": "https://amazon.com/s?k=EXACT+PRODUCT+NAME",
        "logo": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg",
        "deliveryDays": 2,
        "inStock": true
      },
      {
        "name": "Best Buy",
        "price": 309.99,
        "url": "https://bestbuy.com/site/searchpage.jsp?st=EXACT+PRODUCT+NAME",
        "logo": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Best_Buy_logo.svg",
        "deliveryDays": 1,
        "inStock": true
      },
      {
        "name": "Walmart",
        "price": 295.99,
        "url": "https://walmart.com/search/?query=EXACT+PRODUCT+NAME",
        "logo": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg",
        "deliveryDays": 3,
        "inStock": true
      }
    ]
  }
]

Focus on bestselling, trending products that are currently in high demand. Include variety in price ranges and brands.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      console.log('Gemini API Response:', text);
      
      // Extract JSON from response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        try {
          const products = JSON.parse(jsonMatch[0]);
          return products.map((p: any, index: number) => {
            // Create proper search URLs
            const searchQuery = encodeURIComponent(p.name.replace(/[^\w\s]/g, ' ').trim());
            const updatedRetailers = p.retailers.map((retailer: any) => ({
              ...retailer,
              url: this.generateRetailerUrl(retailer.name, p.name)
            }));
            
            return {
              ...p,
              id: `real-${category}-${index + 1}-${Date.now()}`,
              retailers: updatedRetailers
            };
          });
        } catch (parseError) {
          console.error('JSON parsing error:', parseError);
          console.log('Raw response:', text);
          return this.getMockProducts(category, count);
        }
      }
      
      console.warn('No valid JSON found in Gemini response, using mock data');
      return this.getMockProducts(category, count);
    } catch (error) {
      console.error('Gemini API error:', error);
      return this.getMockProducts(category, count);
    }
  }

  async searchProducts(query: string, count: number = 15): Promise<ProductData[]> {
    if (!this.model) {
      console.warn('Gemini API not configured, using mock search');
      return this.getMockSearchResults(query, count);
    }

    try {
      const prompt = `You are a real-time product search engine. Find ${count} ACTUAL products currently available for purchase that match the search query: "${query}"

Search the internet for REAL products that:
1. Match the search query "${query}" exactly or semantically
2. Are currently available for purchase on major retailers
3. Have real product names, brands, and current market prices
4. Include products from different price ranges and brands
5. Are popular, well-reviewed products that customers actually buy

CRITICAL REQUIREMENTS:
- Use EXACT product names as they appear on retailer websites
- Provide CURRENT market prices (check multiple retailers)
- Include REAL specifications and features
- Generate working search URLs for each retailer
- Only include products that actually exist and are for sale

For the search query "${query}", find products that:
- Directly match the search terms
- Are semantically related or similar
- Include alternative products customers might consider
- Cover different price points and brands

Return as valid JSON array with the same structure as before. Make sure all retailer URLs use the exact product name for accurate search results.

Focus on products that are currently trending, bestselling, or highly rated that match "${query}".`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      console.log('Search API Response:', text);
      
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        try {
          const products = JSON.parse(jsonMatch[0]);
          return products.map((p: any, index: number) => {
            const updatedRetailers = p.retailers.map((retailer: any) => ({
              ...retailer,
              url: this.generateRetailerUrl(retailer.name, p.name)
            }));
            
            return {
              ...p,
              id: `search-real-${index + 1}-${Date.now()}`,
              retailers: updatedRetailers
            };
          });
        } catch (parseError) {
          console.error('JSON parsing error:', parseError);
          console.log('Raw response:', text);
          return this.getMockSearchResults(query, count);
        }
      }
      
      console.warn('No valid JSON found in search response, using mock data');
      return this.getMockSearchResults(query, count);
    } catch (error) {
      console.error('Gemini search error:', error);
      return this.getMockSearchResults(query, count);
    }
  }

  async getRecommendations(productId: string, viewedProducts: string[]): Promise<ProductData[]> {
    if (!this.model) {
      return this.getMockRecommendations();
    }

    try {
      const prompt = `Based on user browsing behavior, recommend 6 REAL products that are:
      
- Similar or complementary to recently viewed products
- Currently available for purchase on major retailers
- Well-reviewed and popular products
- From reputable brands with competitive pricing

Provide REAL product recommendations with accurate names, brands, current prices, and working retailer links.

Return in the same JSON format with realistic product data and proper search URLs.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        try {
          const products = JSON.parse(jsonMatch[0]);
          return products.map((p: any, index: number) => {
            const updatedRetailers = p.retailers.map((retailer: any) => ({
              ...retailer,
              url: this.generateRetailerUrl(retailer.name, p.name)
            }));
            
            return {
              ...p,
              id: `rec-real-${index + 1}-${Date.now()}`,
              retailers: updatedRetailers
            };
          });
        } catch (parseError) {
          console.error('JSON parsing error:', parseError);
          return this.getMockRecommendations();
        }
      }
      
      return this.getMockRecommendations();
    } catch (error) {
      console.error('Gemini recommendations error:', error);
      return this.getMockRecommendations();
    }
  }

  private generateRetailerUrl(retailerName: string, productName: string): string {
    const searchQuery = encodeURIComponent(productName.replace(/[^\w\s]/g, ' ').trim());
    
    switch (retailerName.toLowerCase()) {
      case 'amazon':
        return `https://amazon.com/s?k=${searchQuery}`;
      case 'best buy':
        return `https://bestbuy.com/site/searchpage.jsp?st=${searchQuery}`;
      case 'walmart':
        return `https://walmart.com/search/?query=${searchQuery}`;
      case 'target':
        return `https://target.com/s?searchTerm=${searchQuery}`;
      case 'newegg':
        return `https://newegg.com/p/pl?d=${searchQuery}`;
      case 'b&h photo':
      case 'b&h':
        return `https://bhphotovideo.com/c/search?Ntt=${searchQuery}`;
      case 'costco':
        return `https://costco.com/CatalogSearch?keyword=${searchQuery}`;
      case 'home depot':
        return `https://homedepot.com/s/${searchQuery}`;
      case 'lowes':
        return `https://lowes.com/search?searchTerm=${searchQuery}`;
      default:
        return `https://google.com/search?q=${searchQuery}+buy+online`;
    }
  }

  private getMockProducts(category: string, count: number = 12): ProductData[] {
    // Enhanced mock data with more realistic products
    const mockProducts: ProductData[] = [
      {
        id: 'mock-1',
        name: 'Apple iPhone 15 Pro',
        description: 'Latest iPhone with titanium design, A17 Pro chip, and advanced camera system',
        price: 999.99,
        originalPrice: 1099.99,
        brand: 'Apple',
        category: 'electronics',
        rating: 4.8,
        reviewCount: 15420,
        imageUrl: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=500&fit=crop',
        specifications: {
          'Display': '6.1-inch Super Retina XDR',
          'Processor': 'A17 Pro chip',
          'Storage': '128GB',
          'Camera': '48MP Main, 12MP Ultra Wide',
          'Battery': 'Up to 23 hours video playback'
        },
        features: ['Titanium design', 'A17 Pro chip', 'Pro camera system', 'Action Button', 'USB-C'],
        pros: ['Premium build quality', 'Excellent camera', 'Fast performance', 'Long battery life'],
        cons: ['Expensive', 'No charger included', 'Limited storage options'],
        availability: 'in-stock',
        retailers: [
          {
            name: 'Apple Store',
            price: 999.99,
            url: 'https://apple.com/iphone-15-pro',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
            deliveryDays: 2,
            inStock: true
          },
          {
            name: 'Amazon',
            price: 979.99,
            url: 'https://amazon.com/s?k=Apple+iPhone+15+Pro',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg',
            deliveryDays: 1,
            inStock: true
          },
          {
            name: 'Best Buy',
            price: 999.99,
            url: 'https://bestbuy.com/site/searchpage.jsp?st=Apple+iPhone+15+Pro',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Best_Buy_logo.svg',
            deliveryDays: 1,
            inStock: true
          }
        ]
      },
      {
        id: 'mock-2',
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Premium Android smartphone with S Pen, 200MP camera, and AI features',
        price: 1199.99,
        originalPrice: 1299.99,
        brand: 'Samsung',
        category: 'electronics',
        rating: 4.7,
        reviewCount: 12890,
        imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop',
        specifications: {
          'Display': '6.8-inch Dynamic AMOLED 2X',
          'Processor': 'Snapdragon 8 Gen 3',
          'Storage': '256GB',
          'Camera': '200MP Main, 50MP Periscope',
          'Battery': '5000mAh with 45W charging'
        },
        features: ['S Pen included', 'AI photo editing', '100x Space Zoom', 'Titanium frame'],
        pros: ['Excellent display', 'Versatile camera system', 'S Pen functionality', 'Long battery life'],
        cons: ['Very expensive', 'Large and heavy', 'Complex interface'],
        availability: 'in-stock',
        retailers: [
          {
            name: 'Samsung',
            price: 1199.99,
            url: 'https://samsung.com/us/smartphones/galaxy-s24-ultra',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg',
            deliveryDays: 3,
            inStock: true
          },
          {
            name: 'Amazon',
            price: 1149.99,
            url: 'https://amazon.com/s?k=Samsung+Galaxy+S24+Ultra',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg',
            deliveryDays: 2,
            inStock: true
          },
          {
            name: 'Best Buy',
            price: 1199.99,
            url: 'https://bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S24+Ultra',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Best_Buy_logo.svg',
            deliveryDays: 1,
            inStock: true
          }
        ]
      },
      {
        id: 'mock-3',
        name: 'Sony WH-1000XM5 Wireless Headphones',
        description: 'Industry-leading noise canceling headphones with 30-hour battery life',
        price: 349.99,
        originalPrice: 399.99,
        brand: 'Sony',
        category: 'electronics',
        rating: 4.6,
        reviewCount: 18920,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
        specifications: {
          'Battery Life': '30 hours with ANC',
          'Weight': '250g',
          'Connectivity': 'Bluetooth 5.2, NFC',
          'Frequency Response': '4Hz-40kHz',
          'Charging': 'USB-C, Quick charge'
        },
        features: ['Industry-leading noise canceling', 'Speak-to-chat', 'Multipoint connection', 'Quick charge'],
        pros: ['Excellent noise cancellation', 'Comfortable fit', 'Great sound quality', 'Long battery life'],
        cons: ['Expensive', 'Touch controls can be sensitive', 'No wired option without battery'],
        availability: 'in-stock',
        retailers: [
          {
            name: 'Sony',
            price: 349.99,
            url: 'https://sony.com/electronics/headband-headphones/wh-1000xm5',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg',
            deliveryDays: 3,
            inStock: true
          },
          {
            name: 'Amazon',
            price: 329.99,
            url: 'https://amazon.com/s?k=Sony+WH-1000XM5+Wireless+Headphones',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg',
            deliveryDays: 2,
            inStock: true
          },
          {
            name: 'Best Buy',
            price: 349.99,
            url: 'https://bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5+Wireless+Headphones',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Best_Buy_logo.svg',
            deliveryDays: 1,
            inStock: true
          }
        ]
      }
    ];

    return mockProducts.slice(0, count);
  }

  private getMockSearchResults(query: string, count: number = 15): ProductData[] {
    const allProducts = this.getMockProducts('electronics', 20);
    
    // Filter products based on search query
    const searchTerms = query.toLowerCase().split(' ');
    const filteredProducts = allProducts.filter(product => {
      const searchableText = `${product.name} ${product.description} ${product.brand} ${product.category}`.toLowerCase();
      return searchTerms.some(term => searchableText.includes(term));
    });
    
    // If we have filtered results, return them, otherwise return all products
    const results = filteredProducts.length > 0 ? filteredProducts : allProducts;
    return results.slice(0, count);
  }

  private getMockRecommendations(count: number = 6): ProductData[] {
    const allProducts = this.getMockProducts('electronics', 20);
    // Return random products as recommendations
    const shuffled = allProducts.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }
}

export const geminiService = new GeminiProductService();