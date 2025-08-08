import React, { useState } from 'react';
import './Admin.css';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([
    { id: 1, name: 'دفترچه یادداشت', price: 25000, category: 'دفتر', stock: 50 },
    { id: 2, name: 'خودکار فانتزی', price: 12000, category: 'خودکار', stock: 100 },
    { id: 3, name: 'مداد رنگی', price: 18000, category: 'مداد', stock: 75 }
  ]);
  
  const [orders] = useState([
    { id: 1, customer: 'علیرضا محمدی', date: '1403/05/15', total: 125000, status: 'تحویل داده شده' },
    { id: 2, customer: 'مریم رضوی', date: '1403/05/10', total: 87000, status: 'در حال ارسال' },
    { id: 3, customer: 'حسام احمدی', date: '1403/04/22', total: 156000, status: 'آماده ارسال' }
  ]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: '',
    stock: ''
  });

  const handleInputChange = (e) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]: e.target.value
    });
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const product = {
      ...newProduct,
      id: products.length + 1,
      price: parseInt(newProduct.price),
      stock: parseInt(newProduct.stock)
    };
    setProducts([...products, product]);
    setNewProduct({ name: '', price: '', category: '', stock: '' , image: ''});
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  return (
    <div className="admin">
      <div className="admin-container">
        <div className="admin-header">
          <h1>پنل مدیریت</h1>
        </div>
        
        <div className="admin-tabs">
          <button 
            className={activeTab === 'products' ? 'active' : ''}
            onClick={() => setActiveTab('products')}
          >
            مدیریت محصولات
          </button>
          <button 
            className={activeTab === 'orders' ? 'active' : ''}
            onClick={() => setActiveTab('orders')}
          >
            مدیریت سفارشات
          </button>
        </div>
        
        {activeTab === 'products' && (
          <div className="admin-products">
            <h2>افزودن محصول جدید</h2>
            <form onSubmit={handleAddProduct} className="add-product-form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="نام محصول"
                  value={newProduct.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="number"
                  name="price"
                  placeholder="قیمت"
                  value={newProduct.price}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  name="category"
                  placeholder="دسته‌بندی"
                  value={newProduct.category}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="number"
                  name="stock"
                  placeholder="موجودی"
                  value={newProduct.stock}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="file"
                  name="image"
                  placeholder="عکس"
                  value={newProduct.image}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button type="submit" className="add-button">
                افزودن محصول
              </button>
            </form>
            
            <h2>لیست محصولات</h2>
            <div className="products-list">
              {products.map(product => (
                <div key={product.id} className="product-item">
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>قیمت: {product.price.toLocaleString()} تومان</p>
                    <p>دسته‌بندی: {product.category}</p>
                    <p>موجودی: {product.stock}</p>
                    <img src={product.image} alt="" />
                  </div>
                  <button 
                    className="delete-button"
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    حذف
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'orders' && (
          <div className="admin-orders">
            <h2>مدیریت سفارشات</h2>
            <div className="orders-list">
              {orders.map(order => (
                <div key={order.id} className="order-item">
                  <div className="order-header">
                    <span>شماره سفارش: {order.id}</span>
                    <span>مشتری: {order.customer}</span>
                    <span>تاریخ: {order.date}</span>
                  </div>
                  <div className="order-details">
                    <span>مبلغ کل: {order.total.toLocaleString()} تومان</span>
                    <span className={`status ${order.status === 'تحویل داده شده' ? 'delivered' : order.status === 'در حال ارسال' ? 'shipping' : 'ready'}`}>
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

export default Admin;