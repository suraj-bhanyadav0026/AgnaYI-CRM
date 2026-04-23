import React, { useState } from 'react';
import { Plus, Search, Filter, MapPin, Bed, Maximize, Map as MapIcon, Image as ImageIcon } from 'lucide-react';
import { Modal } from '../components/Modal';
import './Properties.css';

export const Properties: React.FC = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Mock data
  const properties = [
    { id: '1', title: 'Luxury Penthouse in Downtown', price: '$1,250,000', type: 'APARTMENT', status: 'AVAILABLE', city: 'New York', area: 'Manhattan', rooms: 4, sizeSqft: 2500, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
    { id: '2', title: 'Modern Villa with Pool', price: '$2,400,000', type: 'VILLA', status: 'NEGOTIATION', city: 'Los Angeles', area: 'Beverly Hills', rooms: 6, sizeSqft: 4200, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80' },
    { id: '3', title: 'Prime Retail Space', price: '$850,000', type: 'SHOP', status: 'AVAILABLE', city: 'Chicago', area: 'Downtown', rooms: 0, sizeSqft: 1200, image: 'https://images.unsplash.com/photo-1555529902-5261145633bf?auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <div className="properties-page animate-fade-in">
      <div className="page-header">
        <div>
          <h1>Property Management</h1>
          <p className="subtitle">Manage listings, galleries, and availability</p>
        </div>
        <button className="btn-primary" onClick={() => setIsAddModalOpen(true)}>
          <Plus size={18} style={{ marginRight: '8px' }} />
          Add Property
        </button>
      </div>

      <div className="table-controls glass-panel" style={{ marginBottom: '24px' }}>
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search by title, location or ID..." />
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <select className="form-control" style={{ width: '150px', background: 'transparent' }}>
            <option value="">All Types</option>
            <option value="APARTMENT">Apartment</option>
            <option value="VILLA">Villa</option>
          </select>
          <button className="btn-secondary filter-btn">
            <Filter size={18} /> Filter
          </button>
          <button className="btn-secondary icon-button" title="Map View">
            <MapIcon size={18} />
          </button>
        </div>
      </div>

      <div className="properties-grid">
        {properties.map(property => (
          <div key={property.id} className="property-card glass-panel">
            <div className="property-image-wrapper">
              <img src={property.image} alt={property.title} className="property-image" />
              <div className="property-status-badge" data-status={property.status}>
                {property.status}
              </div>
              <div className="property-type-badge">
                {property.type}
              </div>
            </div>
            
            <div className="property-content">
              <h3 className="property-title">{property.title}</h3>
              <p className="property-price">{property.price}</p>
              
              <div className="property-location">
                <MapPin size={14} />
                <span>{property.area}, {property.city}</span>
              </div>
              
              <div className="property-features">
                {property.rooms > 0 && (
                  <div className="feature">
                    <Bed size={16} />
                    <span>{property.rooms} Rooms</span>
                  </div>
                )}
                <div className="feature">
                  <Maximize size={16} />
                  <span>{property.sizeSqft} sqft</span>
                </div>
              </div>
            </div>
            
            <div className="property-actions">
              <button className="btn-secondary" style={{ flex: 1, padding: '8px' }}>Edit Details</button>
              <button className="btn-primary" style={{ padding: '8px 12px' }}>
                <ImageIcon size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Property">
        <form>
          <div className="form-group">
            <label>Property Title *</label>
            <input type="text" className="form-control" placeholder="e.g. Luxury Apartment in Downtown" required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Property Type *</label>
              <select className="form-control">
                <option>APARTMENT</option>
                <option>VILLA</option>
                <option>PLOT</option>
                <option>OFFICE</option>
                <option>SHOP</option>
              </select>
            </div>
            <div className="form-group">
              <label>Price *</label>
              <input type="number" className="form-control" placeholder="e.g. 500000" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>City *</label>
              <input type="text" className="form-control" placeholder="e.g. New York" required />
            </div>
            <div className="form-group">
              <label>Area / Locality *</label>
              <input type="text" className="form-control" placeholder="e.g. Manhattan" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Size (sqft)</label>
              <input type="number" className="form-control" placeholder="1200" />
            </div>
            <div className="form-group">
              <label>Rooms</label>
              <input type="number" className="form-control" placeholder="3" />
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea className="form-control" rows={4} placeholder="Describe the property..."></textarea>
          </div>
          <div className="form-group">
            <label>Upload Images (S3 Demo)</label>
            <div style={{ border: '2px dashed var(--border-glass)', borderRadius: '8px', padding: '32px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Drag and drop images here, or click to browse
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Create Property Listing</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
