import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { adminApi } from '../services/api';
import { Monitor, Activity, ArrowLeft } from 'lucide-react';
import Header from '../components/layout/Header';
import '../styles/details.css';

const DeviceDetails = () => {
  const { id } = useParams();
  const [device, setDevice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDevice = async () => {
      try {
        const data = await adminApi.getDevice(id);
        setDevice(data);
      } catch (error) {
        console.error('Failed to fetch device details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDevice();
  }, [id]);

  if (loading) return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>Loading device details...</div>;
  if (!device) return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>Device not found.</div>;

  const isOnline = (new Date() - new Date(device.lastSeen)) / (1000 * 60 * 60) < 24;

  return (
    <>
      <Header 
        title={device.machineName}
        subtitle={`Hardware ID: ${device.machineId}`}
        badge={
          <span className={`status-badge status-${isOnline ? 'active' : 'expired'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        }
        actions={
          <Link to="/devices" className="btn-secondary">
            <ArrowLeft size={16} /> Back to List
          </Link>
        }
      />
      <div className="page-container">
        <div className="details-grid">
          <div className="details-card">
            <div className="details-header">
              <h3><Monitor size={18} /> Machine Specs</h3>
            </div>
            <div className="details-body">
              <div className="info-list">
                <div className="info-item">
                  <span className="info-label">OS Version</span>
                  <span className="info-value">Windows 11 IoT Enterprise</span>
                </div>
                <div className="info-item">
                  <span className="info-label">CPU</span>
                  <span className="info-value">Intel Core i5-1145G7</span>
                </div>
                <div className="info-item">
                  <span className="info-label">RAM</span>
                  <span className="info-value">16 GB DDR4</span>
                </div>
              </div>
            </div>
          </div>

          <div className="details-card">
            <div className="details-header">
              <h3><Activity size={18} /> Connectivity & Ownership</h3>
            </div>
            <div className="details-body">
              <div className="info-list">
                <div className="info-item">
                  <span className="info-label">Last Connection</span>
                  <span className="info-value">{new Date(device.lastSeen).toLocaleString()}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Registration Date</span>
                  <span className="info-value">{new Date(device.registeredAt).toLocaleString()}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Owner ID</span>
                  <Link to={`/users/${device.userId}`} style={{ color: 'var(--brand-solid)', fontWeight: 600 }}>{device.userId}</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeviceDetails;
