import React from 'react';
import { 
  FaShoppingCart, 
  FaUser, 
  FaHome, 
  FaBook, 
  FaPencilAlt, 
  FaPen, 
  FaGamepad,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      {/* Banner Section */}
      <div className="header-banner">
        <div className="banner-content">
          <div className="banner-text">
            <h1>فروشگاه لوازم تحریر پارسا</h1>
            <p>بهترین محصولات با کیفیت بالا برای مدرسه و اداره</p>
            <div className="banner-buttons">
              <button className="btn btn-primary">مشاهده محصولات</button>
              <button className="btn btn-secondary ">درباره ما</button>
            </div>
          </div>
          <div className="banner-image">
           
          </div>
        </div>
      </div>
      
      {/* Navigation Section */}
      <nav className="nav">
        <div className="nav-container">
          <div className="nav-logo">
            <FaHome className="nav-icon" />
            <span>پارسا</span>
          </div>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <a href="/" className="nav-link">
              <FaHome className="nav-icon" />
              <span>خانه</span>
            </a>
            <a href="/products" className="nav-link">
              <FaBook className="nav-icon" />
              <span>محصولات</span>
            </a>
            <a href="/cart" className="nav-link">
              <FaShoppingCart className="nav-icon" />
              <span>سبد خرید</span>
            </a>
            <a href="/user" className="nav-link">
              <FaUser className="nav-icon" />
              <span>پنل کاربری</span>
            </a>
            <a href="/admin" className="nav-link">
              <FaUser className="nav-icon" />
              <span>پنل مدیریت</span>
            </a>
          </div>
          
          <div className="nav-actions">
            {/* <div className="category-icons">
              <FaBook className="category-icon" title="دفتر" />
              <FaPencilAlt className="category-icon" title="مداد" />
              <FaPen className="category-icon" title="خودکار" />
              <FaGamepad className="category-icon" title="اسباب بازی" />
            </div> */}
            <button className="menu-toggle" onClick={toggleMenu}>
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
