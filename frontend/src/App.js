import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import QuestionsPage from './pages/QuestionsPage';
import CompetenciesPage from './pages/CompetenciesPage';
import JobProfilesPage from './pages/JobProfilesPage';
import ProfileDetailPage from './pages/ProfileDetailPage';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="nav-brand">Selectum</h1>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">Job Profiles</Link>
              </li>
              <li className="nav-item">
                <Link to="/questions" className="nav-link">Questions</Link>
              </li>
              <li className="nav-item">
                <Link to="/competencies" className="nav-link">Competencies</Link>
              </li>
            </ul>
          </div>
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<JobProfilesPage />} />
            <Route path="/questions" element={<QuestionsPage />} />
            <Route path="/competencies" element={<CompetenciesPage />} />
            <Route path="/profiles/:profileId" element={<ProfileDetailPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
