import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../services/api';
import { Key, Plus, Search, Eye, MoreVertical, Filter, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '../components/layout/Header';

const LicensesList = () => {
  const [licenses, setLicenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const fetchLicenses = async () => {
      try {
        const response = await adminApi.getLicenses();
        setLicenses(response.data);
      } catch (error) {
        console.error('Failed to fetch licenses:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLicenses();
  }, []);

  const filteredLicenses = licenses.filter(l => {
    const matchesSearch = l.licenseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          l.userId.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'active') return matchesSearch && l.status === 'active';
    if (activeTab === 'expired') return matchesSearch && (l.status === 'expired' || l.status === 'revoked');
    return matchesSearch;
  });

  return (
    <>
      <Header 
        title="License Management" 
        subtitle="View and manage all issued kiosk licenses."
        actions={
          <Link to="/licenses/new" className="btn-primary" style={{ display: 'inline-flex', padding: '10px 16px', borderRadius: '8px', background: 'var(--brand-solid)', color: 'white', fontWeight: 600, fontSize: '14px', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer', textDecoration: 'none', boxShadow: 'var(--shadow-xs)' }}>
            <Plus size={16} /> Issue License
          </Link>
        }
      />
      <div className="page-container">
        <div className="data-table-container">
          <div className="table-toolbar">
            <div className="toolbar-left">
              <span className="table-title">Issued Licenses</span>
              <div className="table-tabs">
                <div 
                  className={`table-tab ${activeTab === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveTab('all')}
                >
                  All Licenses <span className="tab-count">{licenses.length}</span>
                </div>
                <div 
                  className={`table-tab ${activeTab === 'active' ? 'active' : ''}`}
                  onClick={() => setActiveTab('active')}
                >
                  Active <span className="tab-count">{licenses.filter(l => l.status === 'active').length}</span>
                </div>
                <div 
                  className={`table-tab ${activeTab === 'expired' ? 'active' : ''}`}
                  onClick={() => setActiveTab('expired')}
                >
                  Expired/Revoked <span className="tab-count">{licenses.filter(l => l.status !== 'active').length}</span>
                </div>
              </div>
            </div>
            <div className="toolbar-right">
              <div className="search-input-container">
                <Search size={16} />
                <input 
                  type="text" 
                  placeholder="Search licenses..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="table-actions">
                <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ArrowUpDown size={14} /> Sort By
                </button>
                <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Filter size={14} /> Filter
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>Loading licenses...</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}>
                      <input type="checkbox" className="table-checkbox" />
                    </th>
                    <th>License ID</th>
                    <th>User ID</th>
                    <th>Status</th>
                    <th>Issued At</th>
                    <th>Expiry Date</th>
                    <th>Activations</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLicenses.length === 0 ? (
                    <tr>
                      <td colSpan="8" style={{ textAlign: 'center', padding: '48px', color: 'var(--gray-500)' }}>No licenses found.</td>
                    </tr>
                  ) : (
                    filteredLicenses.map(license => (
                      <tr key={license.licenseId}>
                        <td>
                          <input type="checkbox" className="table-checkbox" />
                        </td>
                        <td>
                          <div className="row-hierarchy">
                            <Key size={16} color="var(--gray-400)" />
                            <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{license.licenseId}</span>
                          </div>
                        </td>
                        <td><Link to={`/users/${license.userId}`} style={{ color: 'var(--brand-solid)', fontWeight: 500 }}>{license.userId}</Link></td>
                        <td>
                          <span className={`status-badge status-${license.status}`}>
                            {license.status.charAt(0).toUpperCase() + license.status.slice(1)}
                          </span>
                        </td>
                        <td style={{ fontSize: '13px' }}>{new Date(license.issuedAt).toLocaleDateString()}</td>
                        <td style={{ fontSize: '13px' }}>{new Date(license.expiryDate).toLocaleDateString()}</td>
                        <td style={{ fontSize: '13px' }}>{license.currentActivations} / {license.maxActivations}</td>
                        <td style={{ textAlign: 'right' }}>
                          <div className="actions-cell" style={{ justifyContent: 'flex-end' }}>
                            <Link to={`/licenses/${license.licenseId}`} className="icon-btn"><Eye size={18} /></Link>
                            <button className="icon-btn"><MoreVertical size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          <div className="table-footer">
            <div className="footer-left">
              <div className="items-per-page">
                <select defaultValue="10">
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                </select>
              </div>
              <span className="footer-info">Showing 1 - {filteredLicenses.length} of {licenses.length}</span>
            </div>
            <div className="pagination">
              <button className="pagination-btn" disabled><ChevronLeft size={16} /></button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">3</button>
              <button className="pagination-btn"><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LicensesList;
