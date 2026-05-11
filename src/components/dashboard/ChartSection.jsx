import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { adminApi } from '../../services/api';
import './ChartSection.css';

const ChartSection = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const metrics = await adminApi.getUsageMetrics();
        setData(metrics);
      } catch (error) {
        console.error('Failed to fetch usage metrics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) {
    return <div className="chart-section loading">Loading usage metrics...</div>;
  }

  return (
    <div className="chart-section">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Total Session Duration</h3>
          <div className="chart-subtitle">
            <span className="duration-highlight">2h 32m 57s</span>
            <span className="duration-avg">Avg. Session Duration: 1h 17m 23s</span>
          </div>
        </div>
        <div className="chart-plan-dropdown">
          <span className="dropdown-label">Plan Type: <span className="dropdown-value">All</span></span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="dropdown-icon" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </div>
      
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={data}
            margin={{ top: 20, right: 0, left: -25, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9EAEB" />
            <XAxis xAxisId="0" dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#414651', fontSize: 13, fontWeight: 500}} dy={10} />
            <XAxis xAxisId="1" dataKey="name" axisLine={false} tickLine={false} hide />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#717680', fontSize: 12}} tickFormatter={(val) => `${val}h`} />
            <Tooltip cursor={{fill: 'transparent'}} />
            <Bar xAxisId="0" dataKey="Yesterday" fill="#F2F4F7" radius={[6, 6, 0, 0]} barSize={120} />
            <Bar xAxisId="1" dataKey="Today" fill="#F4B8CD" radius={[6, 6, 0, 0]} barSize={120} />
          </BarChart>
        </ResponsiveContainer>
        
        <div className="chart-footer">
          <div className="x-axis-sublabels">
             {data.map((item, index) => (
               <div key={index} className="sublabel">{item.timeToday}</div>
             ))}
          </div>
          <div className="custom-legend">
            <div className="legend-item">
              <span className="legend-dot pink"></span> Today
            </div>
            <div className="legend-item">
              <span className="legend-dot grey"></span> Yesterday
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartSection;
