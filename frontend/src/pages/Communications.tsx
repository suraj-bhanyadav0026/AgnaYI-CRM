import React, { useState } from 'react';
import { Phone, Mail, MessageSquare, Send, Calendar, User as UserIcon, Clock } from 'lucide-react';
import { Modal } from '../components/Modal';
import './Communications.css';

export const Communications: React.FC = () => {
  const [isSmsModalOpen, setIsSmsModalOpen] = useState(false);

  const activities = [
    { id: 1, type: 'CALL', client: 'Robert Fox', desc: 'Discussed penthouse pricing. Client seems interested.', date: 'Today, 10:30 AM', agent: 'Admin User', duration: '15m' },
    { id: 2, type: 'EMAIL', client: 'Eleanor Pena', desc: 'Sent property brochure and agreement draft.', date: 'Yesterday, 2:15 PM', agent: 'Admin User' },
    { id: 3, type: 'SMS', client: 'Cody Fisher', desc: 'Reminder for site visit tomorrow at 4 PM.', date: '21 May 2026', agent: 'Jane Agent' },
    { id: 4, type: 'VISIT', client: 'Jane Doe', desc: 'Completed site visit for Downtown Apt. Positive sentiment.', date: '20 May 2026', agent: 'Admin User' }
  ];

  const getIcon = (type: string) => {
    switch(type) {
      case 'CALL': return <Phone size={18} className="text-blue" />;
      case 'EMAIL': return <Mail size={18} className="text-yellow" />;
      case 'SMS': return <MessageSquare size={18} className="text-green" />;
      case 'VISIT': return <Calendar size={18} className="text-purple" />;
      default: return <MessageSquare size={18} />;
    }
  };

  return (
    <div className="communications-page animate-fade-in">
      <div className="page-header">
        <div>
          <h1>Communications Hub</h1>
          <p className="subtitle">Centralized timeline for all client interactions</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-secondary">
            <Mail size={18} style={{ marginRight: '8px' }} /> Send Email
          </button>
          <button className="btn-primary" onClick={() => setIsSmsModalOpen(true)}>
            <MessageSquare size={18} style={{ marginRight: '8px' }} /> Send SMS
          </button>
        </div>
      </div>

      <div className="timeline-container glass-panel">
        <h3 style={{ marginBottom: '24px', padding: '0 16px' }}>Recent Activities</h3>
        
        <div className="timeline">
          {activities.map(activity => (
            <div key={activity.id} className="timeline-item">
              <div className="timeline-icon-wrapper">
                {getIcon(activity.type)}
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <span className="timeline-client">{activity.client}</span>
                  <span className="timeline-date">{activity.date}</span>
                </div>
                <p className="timeline-desc">{activity.desc}</p>
                <div className="timeline-footer">
                  <div className="meta-item">
                    <UserIcon size={14} /> {activity.agent}
                  </div>
                  {activity.duration && (
                    <div className="meta-item">
                      <Clock size={14} /> {activity.duration}
                    </div>
                  )}
                  <div className="meta-badge">{activity.type}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={isSmsModalOpen} onClose={() => setIsSmsModalOpen(false)} title="Send SMS via Twilio">
        <form>
          <div className="form-group">
            <label>Recipient Phone *</label>
            <input type="tel" className="form-control" placeholder="+1 234 567 8900" required />
          </div>
          <div className="form-group">
            <label>Message *</label>
            <textarea className="form-control" rows={4} placeholder="Type your message here..." required></textarea>
            <small style={{ color: 'var(--text-secondary)', display: 'block', marginTop: '8px' }}>
              Variables available: {"{client_name}"}, {"{agent_name}"}, {"{date}"}
            </small>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsSmsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">
              <Send size={16} style={{ marginRight: '8px' }} /> Send Message
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
