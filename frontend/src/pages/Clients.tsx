import React, { useState } from 'react';
import { Plus, Search, Filter, Phone, Mail, FileText, UserCircle } from 'lucide-react';
import { Modal } from '../components/Modal';
import './Clients.css';

export const Clients: React.FC = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Mock data
  const clients = [
    { id: '1', name: 'Robert Fox', type: 'BUYER', phone: '+1 234 567 8900', email: 'robert@example.com', tag: 'VIP', deals: 2 },
    { id: '2', name: 'Eleanor Pena', type: 'SELLER', phone: '+1 987 654 3210', email: 'eleanor@example.com', tag: 'HOT', deals: 1 },
    { id: '3', name: 'Cody Fisher', type: 'BUYER', phone: '+1 555 123 4567', email: 'cody@example.com', tag: 'WARM', deals: 0 }
  ];

  const getTagStyle = (tag: string) => {
    switch(tag) {
      case 'VIP': return { bg: 'rgba(212, 175, 55, 0.2)', color: 'var(--accent-gold)', border: 'var(--accent-gold)' };
      case 'HOT': return { bg: 'rgba(239, 68, 68, 0.2)', color: 'var(--status-error)', border: 'var(--status-error)' };
      case 'WARM': return { bg: 'rgba(245, 158, 11, 0.2)', color: 'var(--status-warning)', border: 'var(--status-warning)' };
      case 'COLD': return { bg: 'rgba(59, 130, 246, 0.2)', color: 'var(--status-info)', border: 'var(--status-info)' };
      default: return { bg: 'rgba(255, 255, 255, 0.1)', color: 'var(--text-secondary)', border: 'var(--text-secondary)' };
    }
  };

  return (
    <div className="clients-page animate-fade-in">
      <div className="page-header">
        <div>
          <h1>Client Management</h1>
          <p className="subtitle">Manage buyers, sellers, and their preferences</p>
        </div>
        <button className="btn-primary" onClick={() => setIsAddModalOpen(true)}>
          <Plus size={18} style={{ marginRight: '8px' }} />
          Add Client
        </button>
      </div>

      <div className="table-controls glass-panel">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search clients by name, phone or email..." />
        </div>
        <button className="btn-secondary filter-btn">
          <Filter size={18} /> Filter
        </button>
      </div>

      <div className="clients-grid">
        {clients.map(client => {
          const tagStyle = getTagStyle(client.tag);
          return (
            <div key={client.id} className="client-card glass-panel">
              <div className="client-header">
                <div className="client-avatar-wrapper">
                  <UserCircle size={48} className="client-avatar-icon" />
                  <span className="client-type-badge">{client.type}</span>
                </div>
                <div className="client-title-info">
                  <h3>{client.name}</h3>
                  <span 
                    className="client-tag" 
                    style={{ backgroundColor: tagStyle.bg, color: tagStyle.color, border: `1px solid ${tagStyle.border}` }}
                  >
                    {client.tag}
                  </span>
                </div>
              </div>
              
              <div className="client-contact">
                <div className="contact-item">
                  <Phone size={16} />
                  <span>{client.phone}</span>
                </div>
                <div className="contact-item">
                  <Mail size={16} />
                  <span>{client.email}</span>
                </div>
              </div>
              
              <div className="client-stats">
                <div className="stat-box">
                  <span className="stat-value">{client.deals}</span>
                  <span className="stat-label">Active Deals</span>
                </div>
                <div className="stat-box">
                  <span className="stat-value">3</span>
                  <span className="stat-label">Interactions</span>
                </div>
              </div>
              
              <div className="client-actions">
                <button className="btn-secondary">View Profile</button>
                <button className="icon-button" title="Add Note"><FileText size={18} /></button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Client">
        <form>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" className="form-control" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Client Type *</label>
              <select className="form-control">
                <option>BUYER</option>
                <option>SELLER</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Phone Number *</label>
              <input type="tel" className="form-control" placeholder="+1 234 567 8900" required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" className="form-control" placeholder="john@example.com" />
            </div>
          </div>
          <div className="form-group">
            <label>Tags</label>
            <select className="form-control">
              <option>HOT</option>
              <option>WARM</option>
              <option>COLD</option>
              <option>VIP</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Save Client</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
