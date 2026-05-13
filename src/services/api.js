// Mock data for the Admin Dashboard
const MOCK_USERS = [
  { 
    id: '1', 
    name: 'John Doe',
    email: 'user@example.com', 
    planType: 'Enterprise', 
    deviceUsage: { active: 3, limit: 10 }, 
    expiryDate: '2024-12-01', 
    status: 'Active', 
    lastSession: '2024-05-10T10:00:00Z' 
  },
  { 
    id: '2', 
    name: 'Bob Johnson',
    email: 'bob.johnson@domain.net', 
    planType: 'Pro', 
    deviceUsage: { active: 1, limit: 2 }, 
    expiryDate: '2025-01-15', 
    status: 'Suspended', 
    lastSession: '2023-09-25T14:30:00Z' 
  },
  { 
    id: '3', 
    name: 'Alice Smith',
    email: 'alice.smith@example.org', 
    planType: 'Enterprise', 
    deviceUsage: { active: 1, limit: 5 }, 
    expiryDate: '2025-06-30', 
    status: 'Active', 
    lastSession: '2024-02-15T09:15:00Z' 
  }
];

let MOCK_DEVICES = [
  { machineId: 'M-ABC-123', userId: '1', machineName: 'Kiosk North Wing', registeredAt: '2026-02-15T08:00:00Z', lastSeen: new Date().toISOString(), macAddress: '00:1A:2B:3C:4D:5E', isActive: true },
  { machineId: 'M-XYZ-987', userId: '1', machineName: 'Kiosk South Wing', registeredAt: '2026-03-20T10:30:00Z', lastSeen: '2026-05-10T12:00:00Z', macAddress: '00:1A:2B:3C:4D:5F', isActive: true },
  { machineId: 'M-DEF-456', userId: '1', machineName: 'Kiosk Lobby', registeredAt: '2026-04-01T09:15:00Z', lastSeen: new Date(Date.now() - 3600000).toISOString(), macAddress: '00:1A:2B:3C:4D:60', isActive: true },
  { machineId: 'M-GHI-789', userId: '2', machineName: 'Retail Store A - POS', registeredAt: '2025-11-10T14:20:00Z', lastSeen: new Date(Date.now() - 100000).toISOString(), macAddress: 'A1:B2:C3:D4:E5:F6', isActive: true },
  { machineId: 'M-JKL-012', userId: '2', machineName: 'Retail Store B - POS', registeredAt: '2025-11-12T10:00:00Z', lastSeen: '2026-04-20T08:00:00Z', macAddress: 'A1:B2:C3:D4:E5:F7', isActive: true },
  { machineId: 'M-MNO-345', userId: '3', machineName: 'HQ Reception', registeredAt: '2024-08-05T08:45:00Z', lastSeen: new Date().toISOString(), macAddress: 'BB:CC:DD:EE:FF:11', isActive: true }
];

const MOCK_STATS = {
  totalUsers: 120,
  activeDevices: { active: 251, total: 360 },
  licenseExpiry: 95
};

const MOCK_USAGE_METRICS = [
  { name: 'Enterprise', Today: 5.8, Yesterday: 6.8, timeToday: '7h 24m' },
  { name: 'Pro', Today: 4.2, Yesterday: 5.2, timeToday: '6h 34m' },
  { name: 'Individual', Today: 5.5, Yesterday: 6.4, timeToday: '3h 50m' },
];

const MOCK_LICENSES = [
  { licenseId: 'L-1001', userId: '1', status: 'active', expiryDate: '2027-01-01T00:00:00Z', features: { offline: true, pro: true }, issuedAt: '2026-01-01T00:00:00Z', maxActivations: 5, currentActivations: 3 },
  { licenseId: 'L-1002', userId: '2', status: 'revoked', expiryDate: '2026-12-31T00:00:00Z', features: { offline: false, pro: false }, issuedAt: '2025-05-01T00:00:00Z', maxActivations: 1, currentActivations: 1 },
  { licenseId: 'L-1003', userId: '3', status: 'expired', expiryDate: '2025-01-01T00:00:00Z', features: { offline: true, pro: false }, issuedAt: '2024-01-01T00:00:00Z', maxActivations: 3, currentActivations: 0 },
];

const MOCK_RELEASES = [
  { version: '1.2.0', releaseDate: '2026-05-01T00:00:00Z', checksum: 'sha256-abc123def456', size: 10485760, minKioskVersion: '1.0.0' },
  { version: '1.1.5', releaseDate: '2026-04-15T00:00:00Z', checksum: 'sha256-def456abc123', size: 10485000, minKioskVersion: '1.0.0' },
];

const MOCK_INVOICES = [
  { id: 'INV-2024-001', date: '2024-05-01', amount: '$299.00', status: 'Paid', method: 'Visa ending in 4242' },
  { id: 'INV-2024-002', date: '2024-04-01', amount: '$299.00', status: 'Paid', method: 'Visa ending in 4242' },
  { id: 'INV-2024-003', date: '2024-03-01', amount: '$299.00', status: 'Paid', method: 'Visa ending in 4242' },
];

export const adminApi = {
  login: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@alpacakiosk.com' && password === 'admin') {
          resolve({ token: 'admin-token', role: 'admin', user: { email, name: 'Super Admin' } });
        } else if (email === 'user@example.com' && password === 'user') {
          resolve({ token: 'user-token', role: 'customer', user: MOCK_USERS[0] });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 800);
    });
  },

  getUsers: async () => new Promise(resolve => setTimeout(() => resolve(MOCK_USERS), 500)),
  getUser: async (id) => new Promise(resolve => setTimeout(() => resolve(MOCK_USERS.find(u => u.id === id)), 500)),
  getDashboardStats: async () => new Promise(resolve => setTimeout(() => resolve(MOCK_STATS), 500)),
  getUsageMetrics: async () => new Promise(resolve => setTimeout(() => resolve(MOCK_USAGE_METRICS), 500)),
  
  getLicenses: async () => new Promise(resolve => setTimeout(() => resolve({ data: MOCK_LICENSES, pagination: { page: 1, pageSize: 20, totalItems: 3, totalPages: 1 } }), 500)),
  getLicense: async (id) => new Promise(resolve => setTimeout(() => resolve(MOCK_LICENSES.find(l => l.licenseId === id)), 500)),
  
  getDevices: async (userId = null) => new Promise(resolve => {
    setTimeout(() => {
      const data = userId ? MOCK_DEVICES.filter(d => d.userId === userId) : MOCK_DEVICES;
      resolve({ data, pagination: { page: 1, pageSize: 20, totalItems: data.length, totalPages: 1 } });
    }, 500);
  }),
  getDevice: async (id) => new Promise(resolve => setTimeout(() => resolve(MOCK_DEVICES.find(d => d.machineId === id)), 500)),
  
  addDevice: async (deviceData) => new Promise(resolve => {
    setTimeout(() => {
      const newDevice = { ...deviceData, registeredAt: new Date().toISOString(), lastSeen: new Date().toISOString(), isActive: true };
      MOCK_DEVICES = [...MOCK_DEVICES, newDevice];
      resolve(newDevice);
    }, 800);
  }),

  removeDevice: async (machineId) => new Promise(resolve => {
    setTimeout(() => {
      MOCK_DEVICES = MOCK_DEVICES.filter(d => d.machineId !== machineId);
      resolve({ success: true });
    }, 800);
  }),

  toggleDeviceStatus: async (machineId) => new Promise(resolve => {
    setTimeout(() => {
      MOCK_DEVICES = MOCK_DEVICES.map(d => 
        d.machineId === machineId ? { ...d, isActive: !d.isActive } : d
      );
      resolve({ success: true });
    }, 500);
  }),
  
  getReleases: async () => new Promise(resolve => setTimeout(() => resolve({ data: MOCK_RELEASES, pagination: { page: 1, pageSize: 20, totalItems: 2, totalPages: 1 } }), 500)),
  
  getInvoices: async (userId) => new Promise(resolve => setTimeout(() => resolve(MOCK_INVOICES), 500)),
};
