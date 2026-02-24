export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  retailers: Retailer[];
  category?: string;
}

export interface Retailer {
  name: string;
  price: number;
  deliveryDays: number;
  inStock: boolean;
  url: string;
  logo: string;
}

export interface FilterOptions {
  priceRange: [number, number];
  brand: string;
  inStock: boolean;
}

// Mock data for when Supabase is not configured
export const mockCategories = [
  { name: 'Electronics', slug: 'electronics' },
  { name: 'Home & Kitchen', slug: 'home-kitchen' },
  { name: 'Fashion', slug: 'fashion' },
  { name: 'Books', slug: 'books' },
  { name: 'Sports', slug: 'sports' },
  { name: 'Beauty', slug: 'beauty' }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Sony WH-1000XM4 Wireless Headphones',
    description: 'Industry-leading noise canceling with Dual Noise Sensor technology',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    category: 'electronics',
    retailers: [
      {
        name: 'Amazon',
        price: 279.99,
        deliveryDays: 2,
        inStock: true,
        url: 'https://amazon.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg'
      },
      {
        name: 'Best Buy',
        price: 299.99,
        deliveryDays: 1,
        inStock: true,
        url: 'https://bestbuy.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Best_Buy_logo.svg'
      },
      {
        name: 'B&H Photo',
        price: 289.99,
        deliveryDays: 3,
        inStock: true,
        url: 'https://bhphotovideo.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/8/85/B%26H_Photo_Video_Logo.svg'
      }
    ]
  },
  {
    id: '2',
    name: 'Apple Watch Series 7',
    description: 'Always-On Retina display with comprehensive health and fitness features',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    category: 'electronics',
    retailers: [
      {
        name: 'Apple Store',
        price: 399.99,
        deliveryDays: 2,
        inStock: true,
        url: 'https://apple.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
      },
      {
        name: 'Amazon',
        price: 379.99,
        deliveryDays: 1,
        inStock: true,
        url: 'https://amazon.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg'
      },
      {
        name: 'Target',
        price: 389.99,
        deliveryDays: 2,
        inStock: false,
        url: 'https://target.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Target_logo.svg'
      }
    ]
  },
  {
    id: '3',
    name: 'Ninja AF101 Air Fryer',
    description: '4-quart capacity air fryer with multiple cooking functions',
    imageUrl: 'https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?w=500&h=500&fit=crop',
    category: 'home-kitchen',
    retailers: [
      {
        name: 'Amazon',
        price: 89.99,
        deliveryDays: 2,
        inStock: true,
        url: 'https://amazon.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg'
      },
      {
        name: 'Walmart',
        price: 94.99,
        deliveryDays: 3,
        inStock: true,
        url: 'https://walmart.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg'
      },
      {
        name: 'Target',
        price: 92.99,
        deliveryDays: 2,
        inStock: true,
        url: 'https://target.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Target_logo.svg'
      }
    ]
  },
  {
    id: '4',
    name: 'Nike Air Max 270',
    description: 'Lifestyle sneakers with large Air unit in heel',
    imageUrl: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&h=500&fit=crop',
    category: 'fashion',
    retailers: [
      {
        name: 'Nike',
        price: 150.00,
        deliveryDays: 3,
        inStock: true,
        url: 'https://nike.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg'
      },
      {
        name: 'Amazon',
        price: 139.99,
        deliveryDays: 2,
        inStock: true,
        url: 'https://amazon.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg'
      },
      {
        name: 'Foot Locker',
        price: 150.00,
        deliveryDays: 4,
        inStock: false,
        url: 'https://footlocker.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Foot_Locker_logo.svg'
      }
    ]
  },
  {
    id: '5',
    name: 'KitchenAid Stand Mixer',
    description: 'Professional 5-quart stand mixer with 10 speeds',
    imageUrl: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500&h=500&fit=crop',
    category: 'home-kitchen',
    retailers: [
      {
        name: 'Williams Sonoma',
        price: 449.99,
        deliveryDays: 5,
        inStock: true,
        url: 'https://williams-sonoma.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Williams_Sonoma_logo.svg'
      },
      {
        name: 'Amazon',
        price: 399.99,
        deliveryDays: 2,
        inStock: true,
        url: 'https://amazon.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg'
      },
      {
        name: 'Target',
        price: 429.99,
        deliveryDays: 3,
        inStock: true,
        url: 'https://target.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Target_logo.svg'
      }
    ]
  },
  {
    id: '6',
    name: 'The Midnight Library',
    description: 'Best-selling novel by Matt Haig',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop',
    category: 'books',
    retailers: [
      {
        name: 'Amazon',
        price: 14.99,
        deliveryDays: 2,
        inStock: true,
        url: 'https://amazon.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg'
      },
      {
        name: 'Barnes & Noble',
        price: 16.99,
        deliveryDays: 3,
        inStock: true,
        url: 'https://barnesandnoble.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Barnes_%26_Noble_logo.svg'
      },
      {
        name: 'Target',
        price: 15.49,
        deliveryDays: 2,
        inStock: true,
        url: 'https://target.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Target_logo.svg'
      }
    ]
  },
  {
    id: '7',
    name: 'Wilson Evolution Basketball',
    description: 'Official size indoor basketball',
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500&h=500&fit=crop',
    category: 'sports',
    retailers: [
      {
        name: 'Dick\'s Sporting Goods',
        price: 59.99,
        deliveryDays: 3,
        inStock: true,
        url: 'https://dickssportinggoods.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Dick%27s_Sporting_Goods_logo.svg'
      },
      {
        name: 'Amazon',
        price: 54.99,
        deliveryDays: 2,
        inStock: true,
        url: 'https://amazon.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg'
      },
      {
        name: 'Walmart',
        price: 57.99,
        deliveryDays: 4,
        inStock: false,
        url: 'https://walmart.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg'
      }
    ]
  },
  {
    id: '8',
    name: 'Dyson Airwrap',
    description: 'Complete hair styling system',
    imageUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&h=500&fit=crop',
    category: 'beauty',
    retailers: [
      {
        name: 'Dyson',
        price: 599.99,
        deliveryDays: 5,
        inStock: true,
        url: 'https://dyson.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Dyson_logo.svg'
      },
      {
        name: 'Sephora',
        price: 599.99,
        deliveryDays: 3,
        inStock: false,
        url: 'https://sephora.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Sephora_logo.svg'
      },
      {
        name: 'Ulta Beauty',
        price: 599.99,
        deliveryDays: 4,
        inStock: true,
        url: 'https://ulta.com/product',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Ulta_Beauty_logo.svg'
      }
    ]
  }
]