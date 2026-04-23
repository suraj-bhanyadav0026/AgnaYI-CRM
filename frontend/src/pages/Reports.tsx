import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Download } from 'lucide-react';
import './Reports.css';

export const Reports: React.FC = () => {
  // Mock Data
  const revenueData = [
    { name: 'Jan', revenue: 120000 },
    { name: 'Feb', revenue: 250000 },
    { name: 'Mar', revenue: 180000 },
    { name: 'Apr', revenue: 320000 },
    { name: 'May', revenue: 450000 },
    { name: 'Jun', revenue: 380000 },
  ];

  const leadSourceData = [
    { name: 'Website', value: 400 },
    { name: 'Referral', value: 300 },
    { name: 'n8n', value: 300 },
    { name: 'WhatsApp', value: 200 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="reports-page animate-fade-in">
      <div className="page-header">
        <div>
          <h1>Analytics & Reports</h1>
          <p className="subtitle">Key performance indicators and insights</p>
        </div>
        <button className="btn-secondary">
          <Download size={18} style={{ marginRight: '8px' }} /> Export PDF
        </button>
      </div>

      <div className="reports-grid">
        <div className="chart-card glass-panel col-span-2">
          <h3>Revenue Trend (H1 2026)</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }}
                />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="var(--accent-gold)" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass-panel">
          <h3>Leads by Source</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={leadSourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {leadSourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-glass)' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass-panel col-span-3">
          <h3>Agent Performance Leaderboard</h3>
          <table className="data-table" style={{ marginTop: '16px' }}>
            <thead>
              <tr>
                <th>Agent</th>
                <th>Leads Assigned</th>
                <th>Deals Closed</th>
                <th>Revenue Generated</th>
                <th>Conversion Rate</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Admin User</strong></td>
                <td>45</td>
                <td>12</td>
                <td style={{ color: 'var(--status-success)', fontWeight: 'bold' }}>$2.4M</td>
                <td>26.6%</td>
              </tr>
              <tr>
                <td><strong>Jane Agent</strong></td>
                <td>32</td>
                <td>8</td>
                <td style={{ color: 'var(--status-success)', fontWeight: 'bold' }}>$1.8M</td>
                <td>25.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
