import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Bell, Lock, Palette, Database } from 'lucide-react';

function SettingsPage({ onNavigateHome }) {
  const [activeSection, setActiveSection] = useState('general');

  const sections = [
    { id: 'general', name: 'General', icon: SettingsIcon },
    { id: 'account', name: 'Account', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Lock },
    { id: 'appearance', name: 'Appearance', icon: Palette },
    { id: 'data', name: 'Data & Export', icon: Database }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>
          <SettingsIcon size={32} style={{ color: '#5B9BD5' }} />
          Settings
        </h2>
        <button className="back-button" onClick={onNavigateHome}>
          ← Back to Home
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
        {/* Sidebar */}
        <div className="content-card" style={{ padding: '1.5rem' }}>
          <nav>
            {sections.map(section => {
              const IconComponent = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  style={{
                    width: '100%',
                    padding: '0.9rem 1rem',
                    border: 'none',
                    background: activeSection === section.id ? '#5B9BD5' : 'transparent',
                    color: activeSection === section.id ? 'white' : '#0a1628',
                    textAlign: 'left',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    marginBottom: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: activeSection === section.id ? '600' : '400',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (activeSection !== section.id) {
                      e.currentTarget.style.background = 'rgba(91, 155, 213, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== section.id) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  <IconComponent size={20} />
                  {section.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="content-card">
          <h3 style={{ marginBottom: '1.5rem' }}>
            {sections.find(s => s.id === activeSection)?.name}
          </h3>

          {activeSection === 'general' && (
            <div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#0a1628', fontWeight: '500' }}>
                  Organization Name
                </label>
                <input
                  type="text"
                  placeholder="Your Organization"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#0a1628', fontWeight: '500' }}>
                  Default Region
                </label>
                <select
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '1rem'
                  }}
                >
                  <option>Europe/London</option>
                  <option>Europe/Paris</option>
                  <option>America/New_York</option>
                  <option>Asia/Tokyo</option>
                </select>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                  <input type="checkbox" style={{ width: '20px', height: '20px' }} />
                  <span>Enable email notifications</span>
                </label>
              </div>

              <button className="btn btn-primary">Save Changes</button>
            </div>
          )}

          {activeSection === 'account' && (
            <div>
              <p style={{ color: '#506070', marginBottom: '2rem' }}>
                Manage your account settings and preferences.
              </p>
              <div style={{ padding: '2rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <p style={{ color: '#506070' }}>Account management features coming soon.</p>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div>
              <p style={{ color: '#506070', marginBottom: '2rem' }}>
                Configure how and when you receive notifications.
              </p>
              <div style={{ padding: '2rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <p style={{ color: '#506070' }}>Notification settings coming soon.</p>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div>
              <p style={{ color: '#506070', marginBottom: '2rem' }}>
                Manage your security settings and authentication methods.
              </p>
              <div style={{ padding: '2rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <p style={{ color: '#506070' }}>Security settings coming soon.</p>
              </div>
            </div>
          )}

          {activeSection === 'appearance' && (
            <div>
              <p style={{ color: '#506070', marginBottom: '2rem' }}>
                Customize the look and feel of Selectum.
              </p>
              <div style={{ padding: '2rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <p style={{ color: '#506070' }}>Theme customization coming soon.</p>
              </div>
            </div>
          )}

          {activeSection === 'data' && (
            <div>
              <p style={{ color: '#506070', marginBottom: '2rem' }}>
                Export your data and manage backups.
              </p>
              <div style={{ padding: '2rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <h4 style={{ color: '#0a1628', marginBottom: '1rem' }}>Export Options (Coming Soon)</h4>
                <ul style={{ color: '#506070', lineHeight: '1.8', paddingLeft: '1.5rem' }}>
                  <li>Export all questions as JSON/CSV</li>
                  <li>Export job profiles and competencies</li>
                  <li>Backup all application data</li>
                  <li>Schedule automatic backups</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
