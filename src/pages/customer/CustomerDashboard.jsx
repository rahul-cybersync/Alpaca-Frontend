import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';
import { Monitor, CreditCard, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import Header from '../../components/layout/Header';

const CustomerDashboard = () => {
  const [userData, setUserData] = useState(null);
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem('userData'));
        const [userRes, devicesRes] = await Promise.all([
          adminApi.getUser(storedUser.id),
          adminApi.getDevices(storedUser.id)
        ]);
        setUserData(userRes);
        setDevices(devicesRes.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <div style={{ padding: '60px', textAlign: 'center' }}>Loading your dashboard...</div>;

  return (
    <>
      <Header 
        title={`Welcome, ${userData.name}`} 
        subtitle="Manage your kiosk hardware and monitor your subscription status."
      />
      <div className="page-container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'var(--brand-10)', color: 'var(--brand-solid)' }}>
              <CreditCard size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-label">Active Plan</span>
              <h3 className="stat-value">{userData.planType}</h3>
              <p className="stat-change">Renews on {userData.expiryDate}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#ECFDF3', color: '#027A48' }}>
              <Monitor size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-label">Hardware Usage</span>
              <h3 className="stat-value">{userData.deviceUsage.active} / {userData.deviceUsage.limit}</h3>
              <div className="usage-bar-container" style={{ width: '100%', height: '6px', background: 'var(--gray-100)', borderRadius: '3px', marginTop: '8px', overflow: 'hidden' }}>
                <div 
                  className="usage-bar" 
                  style={{ 
                    width: `${(userData.deviceUsage.active / userData.deviceUsage.limit) * 100}%`, 
                    height: '100%', 
                    background: 'var(--brand-solid)' 
                  }}
                ></div>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#FFFAEB', color: '#B54708' }}>
              <Clock size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-label">Status</span>
              <h3 className="stat-value">{userData.status}</h3>
              <p className="stat-change">Everything looking good</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '24px' }}>
          <div className="data-table-container">
            <div className="table-toolbar">
              <div className="toolbar-left">
                <span className="table-title">Recent Devices</span>
              </div>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Device Name</th>
                  <th>MAC Address</th>
                  <th>Status</th>
                  <th>Last Seen</th>
                </tr>
              </thead>
              <tbody>
                {devices.slice(0, 3).map(device => {
                  const isOnline = (new Date() - new Date(device.lastSeen)) / (1000 * 60 * 60) < 24;
                  return (
                    <tr key={device.machineId}>
                      <td style={{ fontWeight: 600 }}>{device.machineName}</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{device.macAddress}</td>
                      <td>
                        <span className={`status-badge status-${isOnline ? 'active' : 'expired'}`}>
                          {isOnline ? 'Online' : 'Offline'}
                        </span>
                      </td>
                      <td style={{ fontSize: '13px' }}>{new Date(device.lastSeen).toLocaleString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerDashboard;
