import React from 'react';
import { 
  FaBook, 
  FaPencilAlt, 
  FaPen, 
  FaGamepad, 
  FaRuler, 
  FaEraser,
  FaTruck,
  FaUndo,
  FaHeadset
} from 'react-icons/fa';
import './Home.css';

const Home = () => {
  // Product categories with icons
  const categories = [
    { id: 1, name: 'دفتر', icon: <FaBook />, link: '/products?category=notebooks' },
    { id: 2, name: 'مداد', icon: <FaPencilAlt />, link: '/products?category=pencils' },
    { id: 3, name: 'خودکار', icon: <FaPen />, link: '/products?category=pens' },
    { id: 4, name: 'اسباب بازی', icon: <FaGamepad />, link: '/products?category=toys' },
    { id: 5, name: 'ابزار تحریر', icon: <FaRuler />, link: '/products?category=tools' },
    { id: 6, name: 'پاک کن', icon: <FaEraser />, link: '/products?category=erasers' }
  ];

  // Features
  const features = [
    { 
      id: 1, 
      icon: <FaTruck className="feature-icon" />, 
      title: 'ارسال رایگان', 
      description: 'برای خریدهای بالای ۱۰۰ هزار تومان' 
    },
    { 
      id: 2, 
      icon: <FaUndo className="feature-icon" />, 
      title: 'گارانتی بازگشت', 
      description: '۷ روز ضمانت بازگشت کالا' 
    },
    { 
      id: 3, 
      icon: <FaHeadset className="feature-icon" />, 
      title: 'پشتیبانی ۲۴ ساعته', 
      description: 'در خدمتیم تا کمکتان کنیم' 
    }
  ];

  // Sample products
  const products = [
    { id: 1, name: 'دفترچه یادداشت', price: 25000, image: 'https://cdn.pixabay.com/photo/2015/05/28/14/38/ux-787980_960_720.jpg' },
    { id: 2, name: 'خودکار فانتزی', price: 12000, image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295874_960_720.jpg' },
    { id: 3, name: 'مداد رنگی', price: 18000, image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295873_960_720.jpg' },
    { id: 4, name: 'خط کش پلاستیکی', price: 8000, image: 'https://cdn.pixabay.com/photo/2016/03/31/20/11/stationery-1295872_960_720.jpg' }
  ];

  return (
    <div className="home">
      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title text-center">دسته‌بندی محصولات</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <a key={category.id} href={category.link}  className="category-card card">
                <div className="category-icon-wrapper">
                  {category.icon}
                </div>
                <h3 className="category-name">{category.name}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map(feature => (
              <div key={feature.id} className="feature-card card">
                {feature.icon}
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section className="products-section">
        <div className="container">
          <h2 className="section-title text-center">جدیدترین محصولات</h2>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-price">{product.price.toLocaleString()} تومان</p>
                  <button className="btn btn-primary btn-small">افزودن به سبد</button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-3">
            <a href="/products" className="btn btn-secondary">مشاهده همه محصولات</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;