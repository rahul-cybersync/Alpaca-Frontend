import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';
import { CreditCard, CheckCircle2, ShieldCheck, Zap, Info } from 'lucide-react';
import Header from '../../components/layout/Header';

const CustomerPlan = () => {
  const [userData, setUserData] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlanData = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem('userData'));
        const [userRes, invoicesRes] = await Promise.all([
          adminApi.getUser(storedUser.id),
          adminApi.getInvoices(storedUser.id)
        ]);
        setUserData(userRes);
        setInvoices(invoicesRes);
      } catch (err) {
        console.error('Failed to fetch plan data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlanData();
  }, []);

  if (loading) return <div style={{ padding: '60px', textAlign: 'center' }}>Loading your plan details...</div>;

  return (
    <>
      <Header 
        title="Subscription Plan" 
        subtitle="Manage your billing cycle and view your service limits."
      />
      <div className="page-container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px' }}>
          <div className="card" style={{ background: 'white', border: '1px solid var(--gray-200)', borderRadius: '12px', padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
              <div>
                <span className="plan-badge plan-enterprise" style={{ padding: '4px 12px', fontSize: '14px', marginBottom: '12px', display: 'inline-block' }}>
                  {userData.planType} Plan
                </span>
                <h2 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--gray-900)', margin: 0 }}>Active Subscription</h2>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'var(--gray-500)', margin: '0 0 4px 0' }}>Next Renewal</p>
                <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--gray-900)', margin: 0 }}>{userData.expiryDate}</h3>
              </div>
            </div>

            <div style={{ background: 'var(--gray-25)', borderRadius: '12px', padding: '24px', border: '1px solid var(--gray-100)', marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Zap size={20} color="var(--brand-solid)" />
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Plan Features</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  'Unlimited Offline Mode',
                  'Priority Technical Support',
                  'Advanced Remote Monitoring',
                  'Custom Branding Options',
                  'Daily Backup & Sync',
                  'API Access for Analytics'
                ].map((feat, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--gray-600)' }}>
                    <CheckCircle2 size={16} color="#027A48" />
                    {feat}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <button className="btn btn-primary">Upgrade Plan</button>
              <button className="btn btn-secondary">Download Invoices</button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card" style={{ background: 'white', border: '1px solid var(--gray-200)', borderRadius: '12px', padding: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Resource Usage</h3>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--gray-500)' }}>Hardware Units</span>
                  <span style={{ fontWeight: 600 }}>{userData.deviceUsage.active} / {userData.deviceUsage.limit}</span>
                </div>
                <div style={{ height: '8px', background: 'var(--gray-100)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div 
                    style={{ 
                      width: `${(userData.deviceUsage.active / userData.deviceUsage.limit) * 100}%`, 
                      height: '100%', 
                      background: 'var(--brand-solid)' 
                    }}
                  ></div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: 'var(--brand-10)', padding: '12px', borderRadius: '8px' }}>
                <Info size={16} color="var(--brand-solid)" style={{ marginTop: '2px' }} />
                <p style={{ fontSize: '12px', color: 'var(--brand-solid)', margin: 0, lineHeight: 1.5 }}>
                  You are currently using {Math.round((userData.deviceUsage.active / userData.deviceUsage.limit) * 100)}% of your hardware quota.
                </p>
              </div>
            </div>

            <div className="card" style={{ background: 'white', border: '1px solid var(--gray-200)', borderRadius: '12px', padding: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Support</h3>
              <p style={{ fontSize: '13px', color: 'var(--gray-500)', lineHeight: 1.6, marginBottom: '16px' }}>
                Need help with your plan or hardware? Our support team is available 24/7 for Enterprise customers.
              </p>
              <button className="btn btn-secondary" style={{ width: '100%' }}>Contact Support</button>
            </div>
          </div>
        </div>
        <div style={{ marginTop: '24px' }}>
          <div className="card" style={{ background: 'white', border: '1px solid var(--gray-200)', borderRadius: '12px', padding: '0', overflow: 'hidden' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--gray-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>Invoice History</h3>
              <button className="btn btn-secondary" style={{ fontSize: '13px' }}>View All</button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Payment Method</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map(inv => (
                  <tr key={inv.id}>
                    <td style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{inv.id}</td>
                    <td style={{ color: 'var(--gray-500)' }}>{inv.date}</td>
                    <td style={{ fontWeight: 600 }}>{inv.amount}</td>
                    <td>
                      <span className="status-badge status-active" style={{ fontSize: '11px' }}>{inv.status}</span>
                    </td>
                    <td style={{ color: 'var(--gray-500)', fontSize: '13px' }}>{inv.method}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="icon-btn" title="Download PDF">
                        <CreditCard size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerPlan;
