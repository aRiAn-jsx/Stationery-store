import React, { useState, useEffect } from 'react';
import './Cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  // داده‌های نمونه برای سبد خرید
  const sampleCartItems = [
    { id: 1, name: 'دفترچه یادداشت', price: 25000, quantity: 2, image: '/placeholder.jpg' },
    { id: 2, name: 'خودکار فانتزی', price: 12000, quantity: 1, image: '/placeholder.jpg' },
    { id: 3, name: 'مداد رنگی', price: 18000, quantity: 3, image: '/placeholder.jpg' },
  ];

  useEffect(() => {
    setCartItems(sampleCartItems);
  }, []);

  useEffect(() => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotalPrice(total);
  }, [cartItems]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  return (
    <div className="cart">
      <div className="cart-header">
        <h1>سبد خرید</h1>
      </div>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>سبد خرید شما خالی است</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-price">{item.price.toLocaleString()} تومان</p>
                </div>
                <div className="item-quantity">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="item-total">
                  <p>{(item.price * item.quantity).toLocaleString()} تومان</p>
                </div>
                <button className="remove-item" onClick={() => removeItem(item.id)}>
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-item">
              <span>جمع کل:</span>
              <span>{totalPrice.toLocaleString()} تومان</span>
            </div>
            <div className="summary-item">
              <span>هزینه ارسال:</span>
              <span>رایگان</span>
            </div>
            <div className="summary-item total">
              <span>مبلغ قابل پرداخت:</span>
              <span>{totalPrice.toLocaleString()} تومان</span>
            </div>
            <button className="checkout-button">تکمیل سفارش</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;