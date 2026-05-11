import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';
import { Monitor, Plus, Trash2, Search, Filter, ArrowUpDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import Header from '../../components/layout/Header';

const CustomerDevices = () => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDevice, setNewDevice] = useState({ machineName: '', machineId: '', macAddress: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const storedUser = JSON.parse(localStorage.getItem('userData'));

  const fetchDevices = async () => {
    try {
      const res = await adminApi.getDevices(storedUser.id);
      setDevices(res.data);
    } catch (err) {
      console.error('Failed to fetch devices:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const handleAddDevice = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await adminApi.addDevice({
        ...newDevice,
        userId: storedUser.id
      });
      setShowAddModal(false);
      setNewDevice({ machineName: '', machineId: '', macAddress: '' });
      fetchDevices();
    } catch (err) {
      alert('Failed to add device');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveDevice = async (machineId) => {
    if (window.confirm('Are you sure you want to remove this device? It will be immediately deactivated.')) {
      try {
        await adminApi.removeDevice(machineId);
        fetchDevices();
      } catch (err) {
        alert('Failed to remove device');
      }
    }
  };

  const filteredDevices = devices.filter(d => 
    d.machineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.machineId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div style={{ padding: '60px', textAlign: 'center' }}>Loading your hardware inventory...</div>;

  return (
    <>
      <Header 
        title="My Devices" 
        subtitle="Manage and monitor all your registered kiosk units."
      />
      <div className="page-container">
        <div className="data-table-container">
          <div className="table-toolbar">
            <div className="toolbar-left">
              <span className="table-title">Registered Units</span>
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
                <button className="btn btn-primary" onClick={() => setShowAddModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Plus size={16} /> Add Device
                </button>
              </div>
            </div>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Machine Name</th>
                  <th>Machine ID</th>
                  <th>MAC Address</th>
                  <th>Status</th>
                  <th>Last Seen</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDevices.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '48px', color: 'var(--gray-500)' }}>
                      No devices found. Click "Add Device" to register your first unit.
                    </td>
                  </tr>
                ) : (
                  filteredDevices.map(device => {
                    const isOnline = (new Date() - new Date(device.lastSeen)) / (1000 * 60 * 60) < 24;
                    return (
                      <tr key={device.machineId}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Monitor size={18} color="var(--gray-400)" />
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
                          <button 
                            className="icon-btn" 
                            style={{ color: '#F04438' }}
                            title="Remove Device"
                            onClick={() => handleRemoveDevice(device.machineId)}
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            <div className="footer-left">
              <span className="footer-info">Showing {filteredDevices.length} units</span>
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="modal-content" style={{ background: 'white', borderRadius: '12px', width: '100%', maxWidth: '400px', boxShadow: 'var(--shadow-xl)' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid var(--gray-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '18px' }}>Register New Device</h3>
              <button onClick={() => setShowAddModal(false)} className="icon-btn"><X size={20} /></button>
            </div>
            <form onSubmit={handleAddDevice} style={{ padding: '20px' }}>
              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 500 }}>Device Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Lobby Kiosk" 
                  value={newDevice.machineName}
                  onChange={e => setNewDevice({...newDevice, machineName: e.target.value})}
                  required 
                  style={{ width: '100%', padding: '10px', border: '1px solid var(--gray-300)', borderRadius: '8px', outline: 'none' }}
                />
              </div>
              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 500 }}>Machine ID</label>
                <input 
                  type="text" 
                  placeholder="M-XXXX-XXXX" 
                  value={newDevice.machineId}
                  onChange={e => setNewDevice({...newDevice, machineId: e.target.value})}
                  required 
                  style={{ width: '100%', padding: '10px', border: '1px solid var(--gray-300)', borderRadius: '8px', outline: 'none' }}
                />
              </div>
              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 500 }}>MAC Address</label>
                <input 
                  type="text" 
                  placeholder="00:00:00:00:00:00" 
                  value={newDevice.macAddress}
                  onChange={e => setNewDevice({...newDevice, macAddress: e.target.value})}
                  required 
                  style={{ width: '100%', padding: '10px', border: '1px solid var(--gray-300)', borderRadius: '8px', outline: 'none' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{ flex: 1 }}>
                  {isSubmitting ? 'Registering...' : 'Add Device'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default CustomerDevices;
