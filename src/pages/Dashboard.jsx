import React from 'react';
import Header from '../components/layout/Header';
import StatsGrid from '../components/dashboard/StatsGrid';
import ChartSection from '../components/dashboard/ChartSection';
import UserTable from '../components/dashboard/UserTable';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <>
      <Header 
        title="Admin Dashboard" 
        subtitle="Overview of system performance and license distribution."
      />
      <div className="page-container">
        <StatsGrid />
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', marginTop: '24px' }}>
          <ChartSection />
          <UserTable />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
