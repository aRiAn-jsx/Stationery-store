import React from 'react';
import './Banner.css';

const Banner = () => {
  return (
    <div className="banner">
      <div className="banner-content">
        <div className="banner-text">
          <h1>فروشگاه لوازم تحریر آهنما</h1>
          <p>بهترین محصولات با کیفیت بالا و قیمت مناسب</p>
          <button className="btn btn-primary btn-large">
            مشاهده محصولات
          </button>
        </div>
        <div className="banner-image">
          <img src="/placeholder-banner.jpg" alt="بنر فروشگاه" />
        </div>
      </div>
    </div>
  );
};

export default Banner;