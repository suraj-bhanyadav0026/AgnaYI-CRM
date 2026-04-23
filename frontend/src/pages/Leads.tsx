import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Phone, Mail, User as UserIcon } from 'lucide-react';
import { Modal } from '../components/Modal';
import './Leads.css';

export const Leads: React.FC = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Mock data for display
  const leads = [
    { id: '1', name: 'John Doe', phone: '+1 234 567 8900', email: 'john@example.com', source: 'Website', status: 'NEW', score: 85, budget: '$500k - $800k', type: 'VILLA' },
    { id: '2', name: 'Sarah Smith', phone: '+1 987 654 3210', email: 'sarah@example.com', source: 'n8n', status: 'CONTACTED', score: 60, budget: '$300k - $500k', type: 'APARTMENT' },
    { id: '3', name: 'Michael Brown', phone: '+1 555 123 4567', email: 'michael@example.com', source: 'Referral', status: 'SITE_VISIT', score: 95, budget: '$1M+', type: 'PLOT' }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'NEW': return 'var(--status-info)';
      case 'CONTACTED': return 'var(--status-warning)';
      case 'SITE_VISIT': return 'var(--accent-gold)';
      case 'WON': return 'var(--status-success)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <div className="leads-page animate-fade-in">
      <div className="page-header">
        <div>
          <h1>Lead Management</h1>
          <p className="subtitle">Track and convert your prospective clients</p>
        </div>
        <button className="btn-primary" onClick={() => setIsAddModalOpen(true)}>
          <Plus size={18} style={{ marginRight: '8px' }} />
          Add New Lead
        </button>
      </div>

      <div className="table-controls glass-panel">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search leads by name, phone or email..." />
        </div>
        <button className="btn-secondary filter-btn">
          <Filter size={18} /> Filter
        </button>
      </div>

      <div className="table-container glass-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>Lead Info</th>
              <th>Contact Details</th>
              <th>Source & Score</th>
              <th>Preferences</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id}>
                <td>
                  <div className="lead-info">
                    <div className="lead-avatar">{lead.name.charAt(0)}</div>
                    <div>
                      <div className="lead-name">{lead.name}</div>
                      <div className="lead-id">ID: #{lead.id.padStart(4, '0')}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="contact-details">
                    <span><Phone size={14} /> {lead.phone}</span>
                    <span><Mail size={14} /> {lead.email}</span>
                  </div>
                </td>
                <td>
                  <div className="source-score">
                    <span className="source-badge">{lead.source}</span>
                    <div className="score-indicator">
                      <div className="score-bar" style={{ width: `${lead.score}%`, backgroundColor: lead.score > 80 ? 'var(--status-success)' : 'var(--status-warning)' }}></div>
                      <span>{lead.score}/100</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="preferences">
                    <span className="pref-tag">{lead.type}</span>
                    <span className="pref-budget">{lead.budget}</span>
                  </div>
                </td>
                <td>
                  <span className="status-badge" style={{ backgroundColor: `${getStatusColor(lead.status)}20`, color: getStatusColor(lead.status), border: `1px solid ${getStatusColor(lead.status)}50` }}>
                    {lead.status.replace('_', ' ')}
                  </span>
                </td>
                <td>
                  <button className="icon-button"><MoreVertical size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Lead">
        <form>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" className="form-control" placeholder="Jane Doe" required />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input type="tel" className="form-control" placeholder="+1 234 567 8900" required />
            </div>
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" placeholder="jane@example.com" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Property Type Preference</label>
              <select className="form-control">
                <option>APARTMENT</option>
                <option>VILLA</option>
                <option>PLOT</option>
                <option>COMMERCIAL</option>
              </select>
            </div>
            <div className="form-group">
              <label>Budget Range</label>
              <select className="form-control">
                <option>Under $100k</option>
                <option>$100k - $300k</option>
                <option>$300k - $500k</option>
                <option>$500k - $1M</option>
                <option>Over $1M</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Source</label>
            <select className="form-control">
              <option>Manual Entry</option>
              <option>Referral</option>
              <option>Walk-in</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Save Lead</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
