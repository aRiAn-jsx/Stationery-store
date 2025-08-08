import axios from 'axios';

// Mock data for stationery products
const mockProducts = [
  {
    id: 1,
    name: 'دفترچه یادداشت رایز',
    description: 'دفترچه یادداشت با جلد چرمی رایز، 100 برگ',
    price: 25000,
    category: 'دفتر',
    image: 'https://cdn.pixabay.com/photo/2015/05/28/14/38/ux-787980_960_720.jpg',
    inStock: true,
    rating: 4.5,
    reviews: 120
  },
  {
    id: 2,
    name: 'خودکار فانتزی رنگی',
    description: 'خودکار فانتزی با 12 رنگ مختلف',
    price: 12000,
    category: 'خودکار',
    image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295874_960_720.jpg',
    inStock: true,
    rating: 4.2,
    reviews: 85
  },
  {
    id: 3,
    name: 'مداد رنگی 24 رنگ',
    description: 'مداد رنگی با 24 رنگ مختلف، کیفیت بالا',
    price: 18000,
    category: 'مداد',
    image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295873_960_720.jpg',
    inStock: true,
    rating: 4.7,
    reviews: 210
  },
  {
    id: 4,
    name: 'خط کش پلاستیکی 30 سانتی',
    description: 'خط کش پلاستیکی با طراحی مدرن',
    price: 8000,
    category: 'ابزار',
    image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295872_960_720.jpg',
    inStock: true,
    rating: 4.0,
    reviews: 65
  },
  {
    id: 5,
    name: 'پاک کن مغناطیسی',
    description: 'پاک کن مغناطیسی با کیفیت بالا',
    price: 15000,
    category: 'پاک کن',
    image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295871_960_720.jpg',
    inStock: true,
    rating: 4.3,
    reviews: 95
  },
  {
    id: 6,
    name: 'فولدر پلاستیکی',
    description: 'فولدر پلاستیکی با 10 قسمت تقسیم',
    price: 22000,
    category: 'فولدر',
    image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295870_960_720.jpg',
    inStock: true,
    rating: 4.1,
    reviews: 78
  },
  {
    id: 7,
    name: 'مداد شمعی 12 رنگ',
    description: 'مداد شمعی با 12 رنگ مختلف، بدون سم',
    price: 28000,
    category: 'مداد',
    image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295869_960_720.jpg',
    inStock: true,
    rating: 4.6,
    reviews: 150
  },
  {
    id: 8,
    name: 'خودکار ژلی',
    description: 'خودکار ژلی با خودکار 0.7 میلی',
    price: 16000,
    category: 'خودکار',
    image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295868_960_720.jpg',
    inStock: false,
    rating: 4.4,
    reviews: 110
  }
];

// Categories for stationery products
const categories = [
  { id: 1, name: 'دفتر', icon: 'book' },
  { id: 2, name: 'مداد', icon: 'pencil' },
  { id: 3, name: 'خودکار', icon: 'pen' },
  { id: 4, name: 'ابزار', icon: 'ruler' },
  { id: 5, name: 'پاک کن', icon: 'eraser' },
  { id: 6, name: 'فولدر', icon: 'folder' }
];

// Create an axios instance
const api = axios.create({
  baseURL: 'https://api.stationery-shop.com/api', // This is a mock URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock API functions
export const getProducts = async (params = {}) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Filter products based on params
    let filteredProducts = [...mockProducts];
    
    if (params.category) {
      filteredProducts = filteredProducts.filter(product => 
        product.category === params.category
      );
    }
    
    if (params.search) {
      filteredProducts = filteredProducts.filter(product => 
        product.name.includes(params.search) || 
        product.description.includes(params.search)
      );
    }
    
    // Simulate pagination
    const page = params.page || 1;
    const limit = params.limit || 10;
    const start = (page - 1) * limit;
    const end = start + limit;
    
    const paginatedProducts = filteredProducts.slice(start, end);
    
    return {
      data: paginatedProducts,
      total: filteredProducts.length,
      page,
      limit,
    };
  } catch (error) {
    throw new Error('Failed to fetch products');
  }
};

export const getProductById = async (id) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const product = mockProducts.find(p => p.id === parseInt(id));
    
    if (!product) {
      throw new Error('Product not found');
    }
    
    return {
      data: product,
    };
  } catch (error) {
    throw new Error('Failed to fetch product');
  }
};

export const getCategories = async () => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      data: categories,
    };
  } catch (error) {
    throw new Error('Failed to fetch categories');
  }
};

export const searchProducts = async (query) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const results = mockProducts.filter(product => 
      product.name.includes(query) || 
      product.description.includes(query) ||
      product.category.includes(query)
    );
    
    return {
      data: results,
    };
  } catch (error) {
    throw new Error('Failed to search products');
  }
};

// In a real implementation, you would replace the mock functions above with actual API calls like:
/*
export const getProducts = async (params = {}) => {
  try {
    const response = await api.get('/products', { params });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch products');
  }
};

export const getProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch product');
  }
};
*/

export default {
  getProducts,
  getProductById,
  getCategories,
  searchProducts,
};