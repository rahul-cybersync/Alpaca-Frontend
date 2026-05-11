import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { adminApi } from '../services/api';
import { Mail, Shield, MonitorSmartphone, KeyRound, Activity, Eye } from 'lucide-react';
import Header from '../components/layout/Header';
import './UserDetails.css';

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [licenses, setLicenses] = useState([]);
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [userData, licensesResponse, devicesResponse] = await Promise.all([
          adminApi.getUser(id),
          adminApi.getLicenses(),
          adminApi.getDevices()
        ]);
        
        setUser(userData);
        setLicenses(licensesResponse.data.filter(l => l.userId === id));
        setDevices(devicesResponse.data.filter(d => d.userId === id));
      } catch (error) {
        console.error('Failed to fetch user details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [id]);

  if (loading) return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>Loading user details...</div>;
  if (!user) return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>User not found.</div>;

  return (
    <>
      <Header 
        title={user.name}
        subtitle={
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Mail size={14} /> {user.email} &bull; ID: {user.id}
          </span>
        }
        badge={
          <span className={`status-badge status-${user.status.toLowerCase()}`}>
            {user.status}
          </span>
        }
      />
      <div className="page-container">
        <div className="user-details-grid">
          <div className="user-card">
            <div className="card-header">
              <h3><Shield size={18} /> Account Information</h3>
            </div>
            <div className="card-body">
              <div className="info-list">
                <div className="info-item">
                  <span className="info-label">Plan Type</span>
                  <span className={`plan-badge plan-${user.planType.toLowerCase()}`}>{user.planType}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Account Expiry</span>
                  <span className="info-value">{new Date(user.expiryDate).toLocaleDateString()}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Last Session</span>
                  <span className="info-value">{new Date(user.lastSession).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="user-card">
            <div className="card-header">
              <h3><Activity size={18} /> Usage Summary</h3>
            </div>
            <div className="card-body">
              <div className="info-list">
                <div className="info-item">
                  <span className="info-label">Active Devices</span>
                  <span className="info-value">
                    <span style={{ color: 'var(--brand-solid)', fontWeight: 600 }}>{user.deviceUsage?.active || 0}</span> / {user.deviceUsage?.limit || 0} Max
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Total Licenses</span>
                  <span className="info-value">{licenses.length}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Registered Hardware</span>
                  <span className="info-value">{devices.length} Devices</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="user-card full-width">
            <div className="card-header">
              <h3><KeyRound size={18} /> Issued Licenses</h3>
              <Link to="/licenses/new" className="btn-secondary">Issue License</Link>
            </div>
            <div className="card-body" style={{ padding: 0 }}>
               {licenses.length > 0 ? (
                 <table className="data-table">
                   <thead>
                     <tr>
                       <th>License ID</th>
                       <th>Status</th>
                       <th>Issued At</th>
                       <th>Expiry</th>
                       <th>Activations</th>
                       <th style={{ textAlign: 'right' }}>Actions</th>
                     </tr>
                   </thead>
                   <tbody>
                     {licenses.map(license => (
                       <tr key={license.licenseId}>
                         <td><Link to={`/licenses/${license.licenseId}`} style={{ color: 'var(--brand-solid)', fontWeight: 500 }}>{license.licenseId}</Link></td>
                         <td>
                           <span className={`status-badge status-${license.status}`}>
                             {license.status.charAt(0).toUpperCase() + license.status.slice(1)}
                           </span>
                         </td>
                         <td style={{ fontSize: '13px' }}>{new Date(license.issuedAt).toLocaleDateString()}</td>
                         <td style={{ fontSize: '13px' }}>{new Date(license.expiryDate).toLocaleDateString()}</td>
                         <td style={{ fontSize: '13px' }}>{license.currentActivations || 0} / {license.maxActivations}</td>
                         <td style={{ textAlign: 'right' }}>
                           <div className="actions-cell" style={{ justifyContent: 'flex-end' }}>
                             <Link to={`/licenses/${license.licenseId}`} className="icon-btn" title="View Details"><Eye size={18} /></Link>
                           </div>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               ) : (
                 <div style={{ padding: '48px', textAlign: 'center', color: 'var(--gray-500)' }}>
                   No licenses issued to this user.
                 </div>
               )}
            </div>
          </div>

          <div className="user-card full-width">
            <div className="card-header">
              <h3><MonitorSmartphone size={18} /> Registered Devices</h3>
            </div>
            <div className="card-body" style={{ padding: 0 }}>
               {devices.length > 0 ? (
                 <table className="data-table">
                   <thead>
                     <tr>
                       <th>Machine Name</th>
                       <th>Machine ID</th>
                       <th>Status</th>
                       <th>Registered Date</th>
                       <th style={{ textAlign: 'right' }}>Actions</th>
                     </tr>
                   </thead>
                   <tbody>
                     {devices.map(device => {
                       const isOnline = (new Date() - new Date(device.lastSeen)) / (1000 * 60 * 60) < 24;
                       return (
                         <tr key={device.machineId}>
                           <td style={{ fontWeight: 500, color: 'var(--gray-900)' }}>{device.machineName}</td>
                           <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--gray-500)' }}>{device.machineId}</td>
                           <td>
                             <span className={`status-badge status-${isOnline ? 'active' : 'expired'}`}>
                               {isOnline ? 'Online' : 'Offline'}
                             </span>
                           </td>
                           <td style={{ fontSize: '13px' }}>{new Date(device.registeredAt).toLocaleDateString()}</td>
                           <td style={{ textAlign: 'right' }}>
                             <div className="actions-cell" style={{ justifyContent: 'flex-end' }}>
                               <Link to={`/devices/${device.machineId}`} className="icon-btn" title="View Device"><Eye size={18} /></Link>
                             </div>
                           </td>
                         </tr>
                       );
                     })}
                   </tbody>
                 </table>
               ) : (
                 <div style={{ padding: '48px', textAlign: 'center', color: 'var(--gray-500)' }}>
                   No devices registered to this user.
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserDetails;
