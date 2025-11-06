import React, { useState } from 'react';
import { 
  Play, 
  FileText, 
  Lightbulb, 
  Building2, 
  FileSearch, 
  Users, 
  Settings 
} from 'lucide-react';

function HomePage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');

  const tiles = [
    {
      id: 'interview',
      title: 'Start Interview',
      icon: Play,
      description: 'Begin a new candidate interview session',
      size: 'large',
      route: 'suggestions'
    },
    {
      id: 'profiles',
      title: 'Job Profiles',
      icon: FileText,
      description: 'Manage job role profiles and requirements',
      route: 'profiles'
    },
    {
      id: 'competencies',
      title: 'Competencies, Skills & Value',
      icon: Lightbulb,
      description: 'Define and organize competencies',
      route: 'competencies'
    },
    {
      id: 'questions',
      title: 'Question bank',
      icon: Building2,
      description: 'Browse and manage interview questions',
      route: 'questions'
    },
    {
      id: 'cv-analysis',
      title: 'CV analysis',
      icon: FileSearch,
      description: 'Analyze and extract candidate information',
      route: 'cv-analysis'
    },
    {
      id: 'shortlists',
      title: 'Candidate shortlists',
      icon: Users,
      description: 'Review and manage candidate shortlists',
      route: 'shortlists'
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: Settings,
      description: 'Configure application preferences',
      route: 'settings'
    }
  ];

  const handleTileClick = (route) => {
    onNavigate(route);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: Implement contextual search
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <div className="search-container" style={{ position: 'relative' }}>
          <span className="search-icon" style={{ position: 'absolute' }}>🔍</span>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              className="search-bar"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>
        
        <div className="brand-logo">
          <div className="brand-accent"></div>
          <h1>Selectum</h1>
        </div>
      </div>

      <div className="tiles-grid">
        {tiles.map((tile) => {
          const IconComponent = tile.icon;
          return (
            <div
              key={tile.id}
              className={`tile ${tile.size || ''}`}
              onClick={() => handleTileClick(tile.route)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleTileClick(tile.route);
                }
              }}
            >
              <div className="tile-icon">
                <IconComponent size={40} strokeWidth={1.5} />
              </div>
              <h3 className="tile-title">{tile.title}</h3>
              <p className="tile-description">{tile.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HomePage;
