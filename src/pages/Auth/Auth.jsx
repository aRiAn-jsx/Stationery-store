import React, { useState } from 'react';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      console.log('Login attempt with:', formData.email, formData.password);
      // اینجا باید عملیات ورود انجام شود
    } else {
      if (formData.password !== formData.confirmPassword) {
        alert('رمزهای وارد شده مطابقت ندارند');
        return;
      }
      console.log('Register attempt with:', formData);
      // اینجا باید عملیات ثبت نام انجام شود
    }
  };

  return (
    <div className="auth">
      <div className="auth-container">
        <div className="auth-header">
          <h1>{isLogin ? 'ورود به حساب کاربری' : 'ثبت نام'}</h1>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="نام و نام خانوادگی"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
              />
            </div>
          )}
          
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="آدرس ایمیل"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="رمز عبور"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          
          {!isLogin && (
            <div className="form-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder="تکرار رمز عبور"
                value={formData.confirmPassword}
                onChange={handleChange}
                required={!isLogin}
              />
            </div>
          )}
          
          <button type="submit" className="auth-button">
            {isLogin ? 'ورود' : 'ثبت نام'}
          </button>
        </form>
        
        <div className="auth-switch">
          <p>
            {isLogin ? 'حساب کاربری ندارید؟' : 'قبلاً ثبت نام کرده‌اید؟'}
            <button onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'ثبت نام' : 'ورود'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;