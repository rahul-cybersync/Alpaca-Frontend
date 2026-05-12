import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { adminApi } from '../services/api';
import logoUrl from '../assets/icons/alpaca-logo.svg';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const data = await adminApi.login(email, password);
      localStorage.setItem('token', data.token);
      localStorage.setItem('userRole', data.role);
      localStorage.setItem('userData', JSON.stringify(data.user));
      
      if (data.role === 'admin') {
        navigate('/');
      } else {
        navigate('/customer');
      }
    } catch (err) {
      setError('Invalid credentials. For Admin: admin@alpacakiosk.com/admin. For Customer: user@example.com/user');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>

      <div className="login-header">
        <div className="brand-logo" style={{ flexDirection: 'column' }}>
          <img src={logoUrl} alt="Alpaca Logo" className="login-logo-img" />
        </div>
        <p className="login-subtitle">Welcome back, please login to your account.</p>
      </div>

      <form className="login-form" onSubmit={handleLogin}>
        {error && <div className="login-error">{error}</div>}
        
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@alpacakiosk.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary login-btn" 
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="spinner"></div>
          ) : (
            <>
              <LogIn size={18} />
              Sign In
            </>
          )}
        </button>
      </form>
    </>
  );
};

export default Login;
