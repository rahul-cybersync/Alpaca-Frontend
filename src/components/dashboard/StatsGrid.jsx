import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';
import './StatsGrid.css';

const StatsGrid = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminApi.getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="stats-grid-loading">Loading stats...</div>;
  }

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-card-header">
          <h3 className="stat-title">Total Users</h3>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="help-icon">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        </div>
        <div className="stat-value">{stats.totalUsers}</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-card-header">
          <h3 className="stat-title">Active Devices</h3>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="help-icon">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        </div>
        <div className="stat-value">{stats.activeDevices.active} / {stats.activeDevices.total}</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-card-header">
          <h3 className="stat-title">License Expiry</h3>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="help-icon">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        </div>
        <div className="stat-value">{stats.licenseExpiry}</div>
      </div>
    </div>
  );
};

export default StatsGrid;
