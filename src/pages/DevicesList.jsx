import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../services/api';
import { Monitor, Search, Eye, User, ChevronRight, ChevronDown, Filter, ArrowUpDown, ChevronLeft } from 'lucide-react';
import Header from '../components/layout/Header';

const DevicesList = () => {
  const [devices, setDevices] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [collapsedGroups, setCollapsedGroups] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [devicesResponse, usersResponse] = await Promise.all([
          adminApi.getDevices(),
          adminApi.getUsers()
        ]);
        setDevices(devicesResponse.data);
        setUsers(usersResponse);
      } catch (error) {
        console.error('Failed to fetch devices or users:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleGroup = (userId) => {
    setCollapsedGroups(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  const onlineDevicesCount = devices.filter(d => (new Date() - new Date(d.lastSeen)) / (1000 * 60 * 60) < 24).length;

  const filteredDevices = devices.filter(d => {
    const matchesSearch = d.machineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          d.machineId.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (activeTab === 'online') {
      return (new Date() - new Date(d.lastSeen)) / (1000 * 60 * 60) < 24;
    }
    
    return true;
  });

  const groupedData = users.map(user => {
    const userDevices = filteredDevices.filter(d => d.userId === user.id);
    return {
      ...user,
      devices: userDevices
    };
  }).filter(group => group.devices.length > 0 || (searchQuery === '' && group.id));

  if (loading) return <div style={{ padding: '60px', textAlign: 'center', color: 'var(--gray-500)' }}>Loading hardware inventory...</div>;

  return (
    <>
      <Header
        title="Devices"
        subtitle="Monitor and manage all registered kiosk hardware grouped by client."
      />
      <div className="page-container">
        <div className="data-table-container">
          <div className="table-toolbar">
            <div className="toolbar-left">
              <span className="table-title">Hardware Inventory</span>
              <div className="table-tabs">
                <div 
                  className={`table-tab ${activeTab === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveTab('all')}
                >
                  All Devices <span className="tab-count">{devices.length}</span>
                </div>
                <div 
                  className={`table-tab ${activeTab === 'online' ? 'active' : ''}`}
                  onClick={() => setActiveTab('online')}
                >
                  Online <span className="tab-count">{onlineDevicesCount}</span>
                </div>
              </div>
            </div>
            <div className="toolbar-right">
              <div className="search-input-container">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search devices..."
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
                  <th style={{ width: '40px' }}></th>
                  <th>Machine Name</th>
                  <th>Machine ID</th>
                  <th>MAC Address</th>
                  <th>Status</th>
                  <th>Last Seen</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {groupedData.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '48px', color: 'var(--gray-500)' }}>
                      No devices found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  groupedData.map(group => {
                    const isCollapsed = collapsedGroups[group.id];
                    return (
                      <React.Fragment key={group.id}>
                        <tr
                          className="group-header-row"
                          style={{ background: 'var(--gray-25)', cursor: 'pointer' }}
                          onClick={() => toggleGroup(group.id)}
                        >
                          <td style={{ textAlign: 'center' }}>
                            {isCollapsed ? <ChevronRight size={16} color="var(--gray-400)" /> : <ChevronDown size={16} color="var(--gray-400)" />}
                          </td>
                          <td colSpan="6">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <div style={{ background: 'var(--brand-10)', color: 'var(--brand-solid)', padding: '6px', borderRadius: '6px' }}>
                                <User size={14} />
                              </div>
                              <div>
                                <span style={{ fontWeight: 700, color: 'var(--gray-900)', fontSize: '13px' }}>{group.name}</span>
                                <span style={{ color: 'var(--gray-500)', fontSize: '12px', marginLeft: '8px' }}>{group.devices.length} Devices</span>
                              </div>
                              <Link
                                to={`/users/${group.id}`}
                                onClick={(e) => e.stopPropagation()}
                                style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--brand-solid)', fontWeight: 600 }}
                              >
                                View Client <ChevronRight size={14} />
                              </Link>
                            </div>
                          </td>
                        </tr>
                        {!isCollapsed && group.devices.map(device => {
                          const isOnline = (new Date() - new Date(device.lastSeen)) / (1000 * 60 * 60) < 24;
                          return (
                            <tr key={device.machineId}>
                              <td></td>
                              <td>
                                <div className="row-hierarchy">
                                  <div className="hierarchy-line"></div>
                                  <Monitor size={16} color="var(--gray-400)" />
                                  <span style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{device.machineName}</span>
                                </div>
                              </td>
                              <td style={{ fontSize: '12px', color: 'var(--gray-500)', fontFamily: 'monospace' }}>{device.machineId}</td>
                              <td style={{ fontSize: '12px', color: 'var(--gray-500)', fontFamily: 'monospace' }}>{device.macAddress}</td>
                              <td>
                                <span className={`status-badge status-${isOnline ? 'active' : 'expired'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }}></div>
                                  {isOnline ? 'Online' : 'Offline'}
                                </span>
                              </td>
                              <td style={{ fontSize: '12px' }}>{new Date(device.lastSeen).toLocaleString()}</td>
                              <td style={{ textAlign: 'right' }}>
                                <div className="actions-cell" style={{ justifyContent: 'flex-end' }}>
                                  <Link to={`/devices/${device.machineId}`} className="icon-btn" title="View Device Details">
                                    <Eye size={18} />
                                  </Link>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </React.Fragment>
                    );
                  })
                )}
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
                </select>
              </div>
              <span className="footer-info">Showing 1 - {filteredDevices.length} of {devices.length} devices</span>
            </div>
            <div className="pagination">
              <button className="pagination-btn" disabled><ChevronLeft size={16} /></button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn"><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DevicesList;
