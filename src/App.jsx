import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import LicensesList from './pages/LicensesList';
import LicenseDetails from './pages/LicenseDetails';
import LicenseCreate from './pages/LicenseCreate';
import DevicesList from './pages/DevicesList';
import DeviceDetails from './pages/DeviceDetails';
import ReleasesList from './pages/ReleasesList';
import UserDetails from './pages/UserDetails';
import Settings from './pages/Settings';


// Customer Pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import CustomerDevices from './pages/customer/CustomerDevices';
import CustomerPlan from './pages/customer/CustomerPlan';

const RequireAuth = ({ children, allowedRoles = [] }) => {
  const isAuthenticated = localStorage.getItem('token');
  const userRole = localStorage.getItem('userRole');

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    return <Navigate to={userRole === 'admin' ? '/' : '/customer'} replace />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={
          <AuthLayout>
            <Login />
          </AuthLayout>
        } />
        
        <Route path="/" element={
          <RequireAuth>
            <MainLayout />
          </RequireAuth>
        }>
          {/* Admin Routes */}
          <Route index element={
            <RequireAuth allowedRoles={['admin']}>
              <Dashboard />
            </RequireAuth>
          } />
          <Route path="users/:id" element={<RequireAuth allowedRoles={['admin']}><UserDetails /></RequireAuth>} />
          <Route path="licenses" element={<RequireAuth allowedRoles={['admin']}><LicensesList /></RequireAuth>} />
          <Route path="licenses/new" element={<RequireAuth allowedRoles={['admin']}><LicenseCreate /></RequireAuth>} />
          <Route path="licenses/:id" element={<RequireAuth allowedRoles={['admin']}><LicenseDetails /></RequireAuth>} />
          <Route path="devices" element={<RequireAuth allowedRoles={['admin']}><DevicesList /></RequireAuth>} />
          <Route path="devices/:id" element={<RequireAuth allowedRoles={['admin']}><DeviceDetails /></RequireAuth>} />
          <Route path="releases" element={<RequireAuth allowedRoles={['admin']}><ReleasesList /></RequireAuth>} />
          <Route path="settings" element={<RequireAuth><Settings /></RequireAuth>} />


          {/* Customer Routes */}
          <Route path="customer" element={<RequireAuth allowedRoles={['customer']}><CustomerDashboard /></RequireAuth>} />
          <Route path="customer/devices" element={<RequireAuth allowedRoles={['customer']}><CustomerDevices /></RequireAuth>} />
          <Route path="customer/plan" element={<RequireAuth allowedRoles={['customer']}><CustomerPlan /></RequireAuth>} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
