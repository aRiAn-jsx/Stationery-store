import React, { useState } from 'react';
import './User.css';

const User = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [userData, setUserData] = useState({
    name: 'علیرضا محمدی',
    email: 'alireza@example.com',
    phone: '09123456789',
    address: 'تهران، خیابان ولیعصر'
  });

  const [orders] = useState([
    { id: 1, date: '1403/05/15', total: 125000, status: 'تحویل داده شده' },
    { id: 2, date: '1403/05/10', total: 87000, status: 'در حال ارسال' },
    { id: 3, date: '1403/04/22', total: 156000, status: 'تحویل داده شده' }
  ]);

  const handleInputChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Updated user data:', userData);
    // اینجا باید عملیات به‌روزرسانی اطلاعات کاربر انجام شود
  };

  return (
    <div className="user">
      <div className="user-container">
        <div className="user-header">
          <h1>پنل کاربری</h1>
        </div>
        
        <div className="user-tabs">
          <button 
            className={activeTab === 'profile' ? 'active' : ''}
            onClick={() => setActiveTab('profile')}
          >
            اطلاعات کاربری
          </button>
          <button 
            className={activeTab === 'orders' ? 'active' : ''}
            onClick={() => setActiveTab('orders')}
          >
            سفارشات من
          </button>
        </div>
        
        {activeTab === 'profile' && (
          <div className="user-profile">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>نام و نام خانوادگی</label>
                <input
                  type="text"
                  name="name"
                  value={userData.name}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label>ایمیل</label>
                <input
                  type="email"
                  name="email"
                  value={userData.email}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label>تلفن</label>
                <input
                  type="text"
                  name="phone"
                  value={userData.phone}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label>آدرس</label>
                <textarea
                  name="address"
                  value={userData.address}
                  onChange={handleInputChange}
                />
              </div>
              
              <button type="submit" className="update-button">
                به‌روزرسانی اطلاعات
              </button>
            </form>
          </div>
        )}
        
        {activeTab === 'orders' && (
          <div className="user-orders">
            <h2>سفارشات شما</h2>
            <div className="orders-list">
              {orders.map(order => (
                <div key={order.id} className="order-item">
                  <div className="order-header">
                    <span>شماره سفارش: {order.id}</span>
                    <span>تاریخ: {order.date}</span>
                  </div>
                  <div className="order-details">
                    <span>مبلغ کل: {order.total.toLocaleString()} تومان</span>
                    <span className={`status ${order.status === 'تحویل داده شده' ? 'delivered' : 'shipping'}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default User;