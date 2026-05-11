import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { adminApi } from '../services/api';
import { Key, Shield, ArrowLeft } from 'lucide-react';
import Header from '../components/layout/Header';
import '../styles/details.css';

const LicenseDetails = () => {
  const { id } = useParams();
  const [license, setLicense] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLicense = async () => {
      try {
        const data = await adminApi.getLicense(id);
        setLicense(data);
      } catch (error) {
        console.error('Failed to fetch license details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLicense();
  }, [id]);

  if (loading) return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>Loading license details...</div>;
  if (!license) return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>License not found.</div>;

  return (
    <>
      <Header 
        title={`License: ${license.licenseId}`}
        subtitle={`Managing license for user ${license.userId}`}
        actions={
          <Link to="/licenses" className="btn-secondary">
            <ArrowLeft size={16} /> Back to List
          </Link>
        }
      />
      <div className="page-container">
        <div className="details-grid">
          <div className="details-card">
            <div className="details-header">
              <h3><Key size={18} /> License Info</h3>
            </div>
            <div className="details-body">
              <div className="info-list">
                <div className="info-item">
                  <span className="info-label">Status</span>
                  <span className={`status-badge status-${license.status}`}>{license.status.charAt(0).toUpperCase() + license.status.slice(1)}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Issued At</span>
                  <span className="info-value">{new Date(license.issuedAt).toLocaleString()}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Expiry Date</span>
                  <span className="info-value">{new Date(license.expiryDate).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="details-card">
            <div className="details-header">
              <h3><Shield size={18} /> Permissions & Usage</h3>
            </div>
            <div className="details-body">
              <div className="info-list">
                <div className="info-item">
                  <span className="info-label">Offline Validation</span>
                  <span className="info-value">{license.features?.offline ? 'Enabled' : 'Disabled'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Pro Features</span>
                  <span className="info-value">{license.features?.pro ? 'Enabled' : 'Disabled'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Activations</span>
                  <span className="info-value">{license.currentActivations} / {license.maxActivations}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LicenseDetails;
