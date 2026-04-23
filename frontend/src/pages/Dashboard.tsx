import React from 'react';

export const Dashboard: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '2rem', marginBottom: '24px', fontWeight: 600 }}>Dashboard Overview</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        {[
          { label: 'Total Revenue', value: '$2.4M', change: '+12%' },
          { label: 'Active Deals', value: '45', change: '+5%' },
          { label: 'New Leads', value: '128', change: '-2%' },
          { label: 'Conversion Rate', value: '18.5%', change: '+1.2%' }
        ].map((stat, i) => (
          <div key={i} className="glass-panel" style={{ padding: '24px' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px' }}>{stat.label}</p>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{stat.value}</h3>
            <span style={{ 
              color: stat.change.startsWith('+') ? 'var(--status-success)' : 'var(--status-error)',
              fontSize: '0.85rem',
              fontWeight: 500,
              background: stat.change.startsWith('+') ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              padding: '4px 8px',
              borderRadius: '12px'
            }}>
              {stat.change} from last month
            </span>
          </div>
        ))}
      </div>
      
      <div className="glass-panel" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Charts placeholder</p>
      </div>
    </div>
  );
};
