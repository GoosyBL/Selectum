import React from 'react';
import { Users, UserPlus, Filter, Download } from 'lucide-react';

function ShortlistsPage({ onNavigateHome }) {
  // Placeholder data
  const shortlists = [
    {
      id: 1,
      name: 'Senior Developer Candidates',
      count: 12,
      jobProfile: 'Senior Software Engineer',
      createdDate: '2025-01-15'
    },
    {
      id: 2,
      name: 'Scrum Master Finalists',
      count: 5,
      jobProfile: 'Scrum Master',
      createdDate: '2025-01-20'
    }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>
          <Users size={32} style={{ color: '#5B9BD5' }} />
          Candidate Shortlists
        </h2>
        <button className="back-button" onClick={onNavigateHome}>
          ← Back to Home
        </button>
      </div>

      <div className="content-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h3>Your Shortlists</h3>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-secondary" style={{ background: '#f0f0f0', color: '#333', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={18} />
              Filter
            </button>
            <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <UserPlus size={18} />
              New Shortlist
            </button>
          </div>
        </div>

        <p style={{ marginBottom: '2rem', color: '#506070' }}>
          Manage your candidate shortlists, track interview progress, and compare candidates against job profiles.
        </p>

        {shortlists.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'rgba(91, 155, 213, 0.05)',
            borderRadius: '12px'
          }}>
            <Users size={64} color="#5B9BD5" style={{ margin: '0 auto 1rem' }} />
            <h4 style={{ color: '#0a1628', marginBottom: '0.5rem' }}>No shortlists yet</h4>
            <p style={{ color: '#506070' }}>Create your first shortlist to start tracking candidates</p>
            <button className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
              Create Shortlist
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {shortlists.map(shortlist => (
              <div
                key={shortlist.id}
                style={{
                  border: '1px solid #e0e0e0',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  background: 'white'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <h4 style={{ color: '#0a1628', marginBottom: '0.5rem', fontSize: '1.2rem' }}>
                      {shortlist.name}
                    </h4>
                    <p style={{ color: '#506070', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                      Job Profile: <strong>{shortlist.jobProfile}</strong>
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: '#708090' }}>
                      <span>👥 {shortlist.count} candidates</span>
                      <span>📅 Created {new Date(shortlist.createdDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <button 
                    className="btn btn-secondary"
                    style={{ background: '#f0f0f0', color: '#333', padding: '0.5rem 1rem' }}
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: '3rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
          <h4 style={{ color: '#0a1628', marginBottom: '1rem' }}>Features (Coming Soon)</h4>
          <ul style={{ color: '#506070', lineHeight: '1.8', paddingLeft: '1.5rem' }}>
            <li>Create and manage multiple shortlists</li>
            <li>Track candidate interview progress</li>
            <li>Add notes and ratings for each candidate</li>
            <li>Compare candidates side-by-side</li>
            <li>Match candidates against job profile requirements</li>
            <li>Export shortlist as Excel or PDF</li>
            <li>Share shortlists with team members</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ShortlistsPage;
