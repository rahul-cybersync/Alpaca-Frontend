import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../services/api';
import { Search, Eye, MoreVertical, Filter, ArrowUpDown, ChevronLeft, ChevronRight, User } from 'lucide-react';

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await adminApi.getUsers();
        setUsers(data);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user => 
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.planType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>Loading client data...</div>;
  }

  return (
    <div className="data-table-container">
      <div className="table-toolbar">
        <div className="toolbar-left">
          <span className="table-title">Client Management</span>
          <div className="table-tabs">
            <div className="table-tab active">
              All Clients <span className="tab-count">{users.length}</span>
            </div>
            <div className="table-tab">
              Active <span className="tab-count">{users.filter(u => u.status === 'Active').length}</span>
            </div>
          </div>
        </div>
        <div className="toolbar-right">
          <div className="search-input-container">
            <Search size={16} />
            <input 
              type="text" 
              placeholder="Search clients..." 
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
      
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '40px' }}>
                <input type="checkbox" className="table-checkbox" />
              </th>
              <th>Client Email</th>
              <th>Hardware Limit</th>
              <th>Subscription</th>
              <th>Renewal Date</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>
                  <input type="checkbox" className="table-checkbox" />
                </td>
                <td>
                  <div className="row-hierarchy">
                    <User size={16} color="var(--gray-400)" />
                    <Link to={`/users/${user.id}`} style={{ textDecoration: 'none' }}>
                      <span style={{ color: 'var(--brand-solid)', fontWeight: 600 }}>{user.email}</span>
                    </Link>
                  </div>
                </td>
                <td style={{ fontSize: '13px' }}>{user.deviceUsage.active} / {user.deviceUsage.limit} Units</td>
                <td>
                  <span className={`plan-badge plan-${user.planType.toLowerCase()}`}>{user.planType}</span>
                </td>
                <td style={{ fontSize: '13px' }}>{user.expiryDate}</td>
                <td>
                  <span className={`status-badge status-${user.status.toLowerCase()}`}>
                    {user.status}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div className="actions-cell" style={{ justifyContent: 'flex-end' }}>
                    <Link to={`/users/${user.id}`} className="icon-btn" title="View Details">
                      <Eye size={18} />
                    </Link>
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
      
      <div className="table-footer">
        <div className="footer-left">
          <div className="items-per-page">
            <select defaultValue="10">
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
          <span className="footer-info">Showing 1 - {filteredUsers.length} of {users.length} clients</span>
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
  );
};

export default UserTable;
