import React, { useState, useEffect } from 'react';
import { 
  FaSearch, 
  FaFilter, 
  FaShoppingCart,
  FaStar,
  FaStarHalfAlt,
  FaRegStar
} from 'react-icons/fa';
import api from '../../utils/api';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Load products and categories on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch products and categories in parallel
        const [productsResponse, categoriesResponse] = await Promise.all([
          api.getProducts(),
          api.getCategories()
        ]);
        
        setProducts(productsResponse.data);
        setFilteredProducts(productsResponse.data);
        setCategories(categoriesResponse.data);
        setError(null);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter and sort products based on user input
  useEffect(() => {
    let results = [...products];
    
    // Apply search filter
    if (searchTerm) {
      results = results.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply category filter
    if (selectedCategory !== 'all') {
      results = results.filter(product => 
        product.category === selectedCategory
      );
    }
    
    // Apply sorting
    results.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'rating':
          comparison = a.rating - b.rating;
          break;
        default:
          comparison = 0;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });
    
    setFilteredProducts(results);
  }, [searchTerm, selectedCategory, sortBy, sortOrder, products]);

  // Render star ratings
  const renderRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="star-icon full" />);
    }
    
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="star-icon half" />);
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="star-icon empty" />);
    }
    
    return <div className="product-rating">{stars}</div>;
  };

  if (loading) {
    return (
      <div className="products">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>در حال بارگذاری محصولات...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products">
        <div className="container">
          <div className="error-message">
            <p>{error}</p>
            <button className="btn btn-primary" onClick={() => window.location.reload()}>
              تلاش مجدد
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="products">
      <div className="container">
        <div className="products-header">
          <h1>محصولات فروشگاه</h1>
          <p>بهترین محصولات لوازم تحریر با کیفیت بالا</p>
        </div>
        
        {/* Filters Section */}
        <div className="filters-section card">
          <div className="filter-row">
            <div className="search-box">
              <input
                type="text"
                placeholder="جستجوی محصولات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <FaSearch className="search-icon" />
            </div>
            
            <div className="filter-group">
              <label htmlFor="category">دسته‌بندی:</label>
              <select 
                id="category"
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">همه دسته‌بندی‌ها</option>
                {categories.map(category => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label htmlFor="sort">مرتب‌سازی:</label>
              <select 
                id="sort"
                value={`${sortBy}-${sortOrder}`} 
                onChange={(e) => {
                  const [newSortBy, newSortOrder] = e.target.value.split('-');
                  setSortBy(newSortBy);
                  setSortOrder(newSortOrder);
                }}
              >
                <option value="name-asc">نام (صعودی)</option>
                <option value="name-desc">نام (نزولی)</option>
                <option value="price-asc">قیمت (صعودی)</option>
                <option value="price-desc">قیمت (نزولی)</option>
                <option value="rating-desc">امتیاز (نزولی)</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="empty-message card">
            <h3>محصولی یافت نشد</h3>
            <p>برای کلمه کلیدی یا دسته‌بندی انتخابی شما محصولی یافت نشد.</p>
          </div>
        ) : (
          <>
            <div className="products-info">
              <p>
                تعداد محصولات: <span className="product-count">{filteredProducts.length}</span>
              </p>
            </div>
            
            <div className="products-grid">
              {filteredProducts.map(product => (
                <div key={product.id} className="product-item card">
                  <div className="product-image">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      onError={(e) => {
                        e.target.src = 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295874_960_720.jpg';
                      }}
                    />
                    {!product.inStock && (
                      <div className="out-of-stock">ناموجود</div>
                    )}
                  </div>
                  
                  <div className="product-info">
                    <h3 className="product-title">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    
                    <div className="product-meta">
                      <div className="product-category">
                        <span className="category-badge">{product.category}</span>
                      </div>
                      {renderRating(product.rating)}
                    </div>
                    
                    <div className="product-price">
                      {product.price.toLocaleString()} تومان
                    </div>
                    
                    <div className="product-actions">
                      <button className="btn btn-primary btn-add-cart">
                        <FaShoppingCart /> افزودن به سبد
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Products;