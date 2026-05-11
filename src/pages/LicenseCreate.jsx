import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import './LicenseCreate.css';
import Header from '../components/layout/Header';

const LicenseCreate = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userId: '',
    expiryDate: '',
    maxActivations: 1,
    offline: true,
    pro: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call to create license
    setTimeout(() => {
      navigate('/licenses');
    }, 500);
  };

  return (
    <>
      <Header 
        title="Issue New License"
        subtitle="Create and assign a new license to a user."
      />
      <div className="page-container">

      <div className="form-container">
        <form onSubmit={handleSubmit} className="standard-form">
          <div className="form-section">
            <h3>General Details</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>User ID</label>
                <input 
                  type="text" 
                  name="userId" 
                  value={formData.userId} 
                  onChange={handleChange} 
                  placeholder="e.g. user_123"
                  required
                />
              </div>
              <div className="form-group">
                <label>Expiry Date</label>
                <input 
                  type="date" 
                  name="expiryDate" 
                  value={formData.expiryDate} 
                  onChange={handleChange} 
                  required
                />
              </div>
              <div className="form-group">
                <label>Max Activations</label>
                <input 
                  type="number" 
                  name="maxActivations" 
                  value={formData.maxActivations} 
                  onChange={handleChange} 
                  min="1"
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Feature Flags</h3>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  name="offline" 
                  checked={formData.offline} 
                  onChange={handleChange} 
                />
                <div className="checkbox-text">
                  <span className="checkbox-title">Offline Validation</span>
                  <span className="checkbox-desc">Allow this license to be validated without an internet connection using signed tokens.</span>
                </div>
              </label>

              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  name="pro" 
                  checked={formData.pro} 
                  onChange={handleChange} 
                />
                <div className="checkbox-text">
                  <span className="checkbox-title">Pro Features</span>
                  <span className="checkbox-desc">Enable professional tier features for the kiosk.</span>
                </div>
              </label>
            </div>
          </div>

          <div className="form-actions">
            <Link to="/licenses" className="btn-secondary">Cancel</Link>
            <button type="submit" className="btn-primary" style={{ background: 'var(--brand-solid)', color: 'white', padding: '10px 16px', borderRadius: '8px', border: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <Save size={16} /> Issue License
            </button>
          </div>
        </form>
        </div>
      </div>
    </>
  );
};

export default LicenseCreate;
