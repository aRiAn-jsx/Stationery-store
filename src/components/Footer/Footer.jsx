import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>فروشگاه آهنما</h3>
            <p>بهترین محصولات لوازم تحریر با کیفیت بالا و قیمت مناسب</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-telegram"></i></a>
              <a href="#"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>دسته‌بندی محصولات</h4>
            <ul>
              <li><a href="#">دفترها</a></li>
              <li><a href="#">خودکارها</a></li>
              <li><a href="#">مدادها</a></li>
              <li><a href="#">ابزارهای تحریر</a></li>
              <li><a href="#">فولدرها و پوشه‌ها</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>لینک‌های مفید</h4>
            <ul>
              <li><a href="#">درباره ما</a></li>
              <li><a href="#">تماس با ما</a></li>
              <li><a href="#">سوالات متداول</a></li>
              <li><a href="#">قوانین و مقررات</a></li>
              <li><a href="#">حریم خصوصی</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>اطلاعات تماس</h4>
            <ul>
              <li><i className="fas fa-map-marker-alt"></i> تهران، خیابان ولیعصر</li>
              <li><i className="fas fa-phone"></i> 021-12345678</li>
              <li><i className="fas fa-envelope"></i> info@ahnmashop.com</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 1403 فروشگاه لوازم تحریر آهنما. تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;