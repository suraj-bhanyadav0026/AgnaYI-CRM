import React, { useState } from 'react';
import { Plus, Search, Filter, MoreHorizontal, DollarSign } from 'lucide-react';
import { Modal } from '../components/Modal';
import './Deals.css';

const STAGES = ['INQUIRY', 'SITE_VISIT', 'NEGOTIATION', 'AGREEMENT', 'REGISTRATION', 'CLOSED'];

export const Deals: React.FC = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Mock data
  const initialDeals = [
    { id: '1', title: 'Penthouse Sale', client: 'Robert Fox', value: 1250000, stage: 'NEGOTIATION', date: '24 May 2026' },
    { id: '2', title: 'Villa Rental', client: 'Eleanor Pena', value: 85000, stage: 'AGREEMENT', date: '12 Jun 2026' },
    { id: '3', title: 'Retail Space', client: 'Cody Fisher', value: 850000, stage: 'INQUIRY', date: '10 Jul 2026' },
    { id: '4', title: 'Downtown Apt', client: 'Jane Doe', value: 450000, stage: 'SITE_VISIT', date: '28 May 2026' }
  ];

  const [deals, setDeals] = useState(initialDeals);

  const handleDragStart = (e: React.DragEvent, dealId: string) => {
    e.dataTransfer.setData('dealId', dealId);
  };

  const handleDrop = (e: React.DragEvent, stage: string) => {
    e.preventDefault();
    const dealId = e.dataTransfer.getData('dealId');
    setDeals(deals.map(deal => deal.id === dealId ? { ...deal, stage } : deal));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="deals-page animate-fade-in">
      <div className="page-header">
        <div>
          <h1>Deal Management</h1>
          <p className="subtitle">Visual Kanban pipeline for active deals</p>
        </div>
        <button className="btn-primary" onClick={() => setIsAddModalOpen(true)}>
          <Plus size={18} style={{ marginRight: '8px' }} />
          Create Deal
        </button>
      </div>

      <div className="table-controls glass-panel" style={{ marginBottom: '24px' }}>
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search deals by title or client..." />
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-secondary filter-btn">
            <Filter size={18} /> Filter
          </button>
        </div>
      </div>

      <div className="kanban-board">
        {STAGES.map(stage => (
          <div 
            key={stage} 
            className="kanban-column glass-panel"
            onDrop={(e) => handleDrop(e, stage)}
            onDragOver={handleDragOver}
          >
            <div className="kanban-header">
              <h3>{stage.replace('_', ' ')}</h3>
              <div className="kanban-count">
                {deals.filter(d => d.stage === stage).length}
              </div>
            </div>
            
            <div className="kanban-total">
              {formatCurrency(deals.filter(d => d.stage === stage).reduce((sum, d) => sum + d.value, 0))}
            </div>

            <div className="kanban-cards">
              {deals.filter(d => d.stage === stage).map(deal => (
                <div 
                  key={deal.id} 
                  className="deal-card"
                  draggable
                  onDragStart={(e) => handleDragStart(e, deal.id)}
                >
                  <div className="deal-card-header">
                    <h4>{deal.title}</h4>
                    <button className="icon-button-small"><MoreHorizontal size={14} /></button>
                  </div>
                  <div className="deal-client">{deal.client}</div>
                  <div className="deal-footer">
                    <div className="deal-value">
                      <DollarSign size={12} />
                      {formatCurrency(deal.value)}
                    </div>
                    <div className="deal-date">{deal.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Create New Deal">
        <form>
          <div className="form-group">
            <label>Deal Title *</label>
            <input type="text" className="form-control" placeholder="e.g. Penthouse Sale" required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Select Client *</label>
              <select className="form-control">
                <option>Robert Fox</option>
                <option>Eleanor Pena</option>
              </select>
            </div>
            <div className="form-group">
              <label>Select Property (Optional)</label>
              <select className="form-control">
                <option>None</option>
                <option>Luxury Penthouse</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Deal Value ($) *</label>
              <input type="number" className="form-control" placeholder="1000000" required />
            </div>
            <div className="form-group">
              <label>Commission (%)</label>
              <input type="number" className="form-control" placeholder="2.5" />
            </div>
          </div>
          <div className="form-group">
            <label>Expected Close Date</label>
            <input type="date" className="form-control" />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Create Deal</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
