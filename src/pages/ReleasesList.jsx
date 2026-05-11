import React, { useEffect, useState } from 'react';
import { adminApi } from '../services/api';
import { Package, Upload, Download, Search, MoreVertical, Filter, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';

import Header from '../components/layout/Header';

const ReleasesList = () => {
  const [releases, setReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [pagination, setPagination] = useState({ page: 1, pageSize: 20, totalItems: 0, totalPages: 1 });

  useEffect(() => {
    const fetchReleases = async () => {
      try {
        const response = await adminApi.getReleases();
        setReleases(response.data);
        setPagination(response.pagination);
      } catch (error) {
        console.error('Failed to fetch releases:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReleases();
  }, []);

  const filteredReleases = releases.filter(release => 
    release.version.toLowerCase().includes(searchQuery.toLowerCase()) ||
    release.minKioskVersion.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Header 
        title="Software Releases"
        subtitle="Manage and distribute updates for Kiosk clients."
        actions={
          <button className="btn-primary" style={{ display: 'inline-flex', padding: '10px 16px', borderRadius: '8px', background: 'var(--brand-solid)', color: 'white', fontWeight: 600, fontSize: '14px', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer', boxShadow: 'var(--shadow-xs)' }}>
            <Upload size={16} /> Publish Release
          </button>
        }
      />
      <div className="page-container">
        <div className="data-table-container">
          <div className="table-toolbar">
            <div className="toolbar-left">
              <span className="table-title">Available Releases</span>
              <div className="table-tabs">
                <div className="table-tab active">
                  All Releases <span className="tab-count">{releases.length}</span>
                </div>
                <div className="table-tab">
                  Stable <span className="tab-count">{releases.length}</span>
                </div>
              </div>
            </div>
            <div className="toolbar-right">
              <div className="search-input-container">
                <Search size={16} />
                <input 
                  type="text" 
                  placeholder="Search releases..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="table-actions">
                <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ArrowUpDown size={14} /> Sort
                </button>
                <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Filter size={14} /> Filter
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>Loading releases...</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}>
                      <input type="checkbox" className="table-checkbox" />
                    </th>
                    <th>Version</th>
                    <th>Release Date</th>
                    <th>Min Kiosk Version</th>
                    <th>Size</th>
                    <th>Checksum</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReleases.map((release, idx) => (
                    <tr key={release.version}>
                      <td>
                        <input type="checkbox" className="table-checkbox" />
                      </td>
                      <td>
                        <div className="row-hierarchy">
                          <Package size={16} color={idx === 0 ? 'var(--brand-solid)' : 'var(--gray-400)'} />
                          <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>v{release.version}</span>
                          {idx === 0 && <span className="status-badge status-active" style={{ marginLeft: '8px', fontSize: '10px' }}>Latest</span>}
                        </div>
                      </td>
                      <td style={{ fontSize: '13px' }}>{new Date(release.releaseDate).toLocaleDateString()}</td>
                      <td style={{ fontSize: '13px' }}>v{release.minKioskVersion}</td>
                      <td style={{ fontSize: '13px' }}>{(release.size / (1024 * 1024)).toFixed(2)} MB</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '11px', color: 'var(--gray-500)' }}>
                        {release.checksum.substring(0, 16)}...
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="actions-cell" style={{ justifyContent: 'flex-end' }}>
                          <button className="icon-btn" title="Download Binary">
                            <Download size={18} />
                          </button>
                          <button className="icon-btn">
                            <MoreVertical size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="table-footer">
            <div className="footer-left">
              <div className="items-per-page">
                <select defaultValue="20">
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
              </div>
              <span className="footer-info">Showing 1 - {filteredReleases.length} of {pagination.totalItems}</span>
            </div>
            <div className="pagination">
              <button className="pagination-btn" disabled={pagination.page === 1}><ChevronLeft size={16} /></button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn" disabled={pagination.page === pagination.totalPages}><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReleasesList;
