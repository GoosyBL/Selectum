import React, { useState } from 'react';
import './App.css';
import HomePage from './pages/HomePage';
import QuestionsView from './components/QuestionsView';
import CompetenciesView from './components/CompetenciesView';
import JobProfilesView from './components/JobProfilesView';
import SuggestionsView from './components/SuggestionsView';
import CVAnalysisPage from './pages/CVAnalysisPage';
import ShortlistsPage from './pages/ShortlistsPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const navigateHome = () => {
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} />;
      
      case 'questions':
        return (
          <div className="page-container">
            <div className="page-header">
              <h2>Question Bank</h2>
              <button className="back-button" onClick={navigateHome}>
                ← Back to Home
              </button>
            </div>
            <div className="content-card">
              <QuestionsView />
            </div>
          </div>
        );
      
      case 'competencies':
        return (
          <div className="page-container">
            <div className="page-header">
              <h2>Competencies, Skills & Values</h2>
              <button className="back-button" onClick={navigateHome}>
                ← Back to Home
              </button>
            </div>
            <div className="content-card">
              <CompetenciesView />
            </div>
          </div>
        );
      
      case 'profiles':
        return (
          <div className="page-container">
            <div className="page-header">
              <h2>Job Profiles</h2>
              <button className="back-button" onClick={navigateHome}>
                ← Back to Home
              </button>
            </div>
            <div className="content-card">
              <JobProfilesView />
            </div>
          </div>
        );
      
      case 'suggestions':
        return (
          <div className="page-container">
            <div className="page-header">
              <h2>Start Interview</h2>
              <button className="back-button" onClick={navigateHome}>
                ← Back to Home
              </button>
            </div>
            <div className="content-card">
              <SuggestionsView />
            </div>
          </div>
        );
      
      case 'cv-analysis':
        return <CVAnalysisPage onNavigateHome={navigateHome} />;
      
      case 'shortlists':
        return <ShortlistsPage onNavigateHome={navigateHome} />;
      
      case 'settings':
        return <SettingsPage onNavigateHome={navigateHome} />;
      
      default:
        return <HomePage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;
