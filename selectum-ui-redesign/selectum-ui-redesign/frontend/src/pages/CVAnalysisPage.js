import React, { useState } from 'react';
import { FileUp, Download, Sparkles } from 'lucide-react';

function CVAnalysisPage({ onNavigateHome }) {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
    }
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    // TODO: Implement CV analysis with Claude API
    setTimeout(() => {
      setAnalyzing(false);
      alert('CV Analysis feature coming soon! This will use Claude AI to extract skills, experience, and match against job profiles.');
    }, 2000);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>
          <Sparkles size={32} style={{ color: '#5B9BD5' }} />
          CV Analysis
        </h2>
        <button className="back-button" onClick={onNavigateHome}>
          ← Back to Home
        </button>
      </div>

      <div className="content-card">
        <h3>Upload Candidate CV</h3>
        <p style={{ marginBottom: '2rem' }}>
          Upload a CV to automatically extract candidate information, skills, and experience. 
          Our AI will analyze and match against your job profiles.
        </p>

        <div style={{
          border: '2px dashed #5B9BD5',
          borderRadius: '12px',
          padding: '3rem',
          textAlign: 'center',
          background: 'rgba(91, 155, 213, 0.05)',
          marginBottom: '2rem'
        }}>
          <FileUp size={64} color="#5B9BD5" style={{ margin: '0 auto 1rem' }} />
          <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
            {file ? `Selected: ${file.name}` : 'Drag & drop CV here or click to browse'}
          </p>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileUpload}
            style={{
              padding: '0.7rem 1.5rem',
              borderRadius: '8px',
              border: 'none',
              background: '#5B9BD5',
              color: 'white',
              cursor: 'pointer'
            }}
          />
        </div>

        {file && (
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button 
              className="btn btn-primary"
              onClick={handleAnalyze}
              disabled={analyzing}
            >
              {analyzing ? 'Analyzing...' : 'Analyze CV'}
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => setFile(null)}
              disabled={analyzing}
              style={{ background: '#f0f0f0', color: '#333' }}
            >
              Clear
            </button>
          </div>
        )}

        <div style={{ marginTop: '3rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
          <h4 style={{ color: '#0a1628', marginBottom: '1rem' }}>Features (Coming Soon)</h4>
          <ul style={{ color: '#506070', lineHeight: '1.8', paddingLeft: '1.5rem' }}>
            <li>Automatic skill extraction</li>
            <li>Experience timeline analysis</li>
            <li>Job profile matching with relevance scores</li>
            <li>Competency gap identification</li>
            <li>Interview question suggestions based on CV</li>
            <li>Export analysis as PDF report</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CVAnalysisPage;
