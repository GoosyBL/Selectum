import React, { useState, useEffect } from 'react';
import { jobProfilesApi, suggestionsApi } from '../services/api';

function SuggestionsView() {
  const [jobProfiles, setJobProfiles] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [suggestions, setSuggestions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [error, setError] = useState(null);
  const [selectedQuestions, setSelectedQuestions] = useState(new Set());

  useEffect(() => {
    loadJobProfiles();
  }, []);

  const loadJobProfiles = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await jobProfilesApi.getAll();
      setJobProfiles(response.data.jobProfiles || []);
    } catch (err) {
      setError('Failed to load job profiles. Please check your API configuration.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadSuggestions = async (profileId) => {
    try {
      setLoadingSuggestions(true);
      setError(null);
      const response = await suggestionsApi.getForJobProfile(profileId);
      setSuggestions(response.data);
      setSelectedQuestions(new Set());
    } catch (err) {
      setError('Failed to load suggestions');
      console.error(err);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const handleProfileSelect = (profile) => {
    setSelectedProfile(profile);
    loadSuggestions(profile.id);
  };

  const toggleQuestionSelection = (questionId) => {
    setSelectedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const getRelevanceBadge = (score) => {
    if (score >= 70) {
      return <span className="relevance-badge relevance-high">High Match ({score}%)</span>;
    } else if (score >= 40) {
      return <span className="relevance-badge relevance-medium">Medium Match ({score}%)</span>;
    } else {
      return <span className="relevance-badge relevance-low">Low Match ({score}%)</span>;
    }
  };

  const exportInterviewGuide = () => {
    if (selectedQuestions.size === 0) {
      alert('Please select at least one question to export');
      return;
    }

    const selected = suggestions.suggestions.filter(s => selectedQuestions.has(s.id));
    
    let content = `INTERVIEW GUIDE\n`;
    content += `==================\n\n`;
    content += `Position: ${selectedProfile.title}\n`;
    content += `Seniority Level: ${selectedProfile.seniorityLevel}\n`;
    content += `Required Competencies: ${selectedProfile.requiredCompetencies.join(', ')}\n`;
    content += `\n\n`;
    content += `SELECTED QUESTIONS (${selected.length})\n`;
    content += `==================\n\n`;

    selected.forEach((question, index) => {
      content += `${index + 1}. ${question.questionText}\n`;
      content += `   Relevance: ${question.relevanceScore}%\n`;
      content += `   Competencies: ${question.competencies.join(', ')}\n`;
      content += `   Seniority: ${question.seniorityLevel}\n`;
      if (question.interviewerNotes) {
        content += `   Notes: ${question.interviewerNotes}\n`;
      }
      content += `\n`;
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interview-guide-${selectedProfile.title.replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <div className="view-container"><div className="loading">Loading job profiles...</div></div>;
  }

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Question Suggestions</h2>
        {selectedQuestions.size > 0 && (
          <button className="btn btn-success" onClick={exportInterviewGuide}>
            Export Selected ({selectedQuestions.size})
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      {jobProfiles.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💡</div>
          <p>No job profiles available. Create a job profile first to get question suggestions!</p>
        </div>
      ) : (
        <>
          <div className="form-group">
            <label>Select a Job Profile</label>
            <select
              className="form-control"
              value={selectedProfile?.id || ''}
              onChange={(e) => {
                const profile = jobProfiles.find(p => p.id === e.target.value);
                if (profile) handleProfileSelect(profile);
              }}
            >
              <option value="">-- Choose a profile --</option>
              {jobProfiles.map(profile => (
                <option key={profile.id} value={profile.id}>
                  {profile.title} ({profile.seniorityLevel})
                </option>
              ))}
            </select>
          </div>

          {loadingSuggestions && (
            <div className="loading">Loading suggestions...</div>
          )}

          {suggestions && !loadingSuggestions && (
            <div style={{ marginTop: '2rem' }}>
              <div style={{ 
                background: '#f8f9ff', 
                padding: '1.5rem', 
                borderRadius: '8px',
                marginBottom: '2rem'
              }}>
                <h3 style={{ marginBottom: '1rem' }}>Profile: {suggestions.jobProfile.title}</h3>
                <p>
                  <strong>Seniority:</strong> {suggestions.jobProfile.seniorityLevel} | 
                  <strong> Required Competencies:</strong> {suggestions.jobProfile.requiredCompetencies.join(', ')}
                </p>
                <p style={{ marginTop: '0.5rem' }}>
                  <strong>Total Suggestions:</strong> {suggestions.totalSuggestions} | 
                  <strong> High Relevance:</strong> {suggestions.highRelevanceSuggestions} | 
                  <strong> Medium:</strong> {suggestions.mediumRelevanceSuggestions} | 
                  <strong> Low:</strong> {suggestions.lowRelevanceSuggestions}
                </p>
              </div>

              {suggestions.suggestions.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">🔍</div>
                  <p>No matching questions found for this profile. Try adding more questions or adjusting the competencies.</p>
                </div>
              ) : (
                <div>
                  <h3 style={{ marginBottom: '1rem' }}>Suggested Questions</h3>
                  {suggestions.suggestions.map((question) => (
                    <div key={question.id} className="card">
                      <div style={{ display: 'flex', alignItems: 'start', gap: '1rem' }}>
                        <input
                          type="checkbox"
                          checked={selectedQuestions.has(question.id)}
                          onChange={() => toggleQuestionSelection(question.id)}
                          style={{ marginTop: '0.25rem', width: '20px', height: '20px' }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                            <strong style={{ fontSize: '1.1rem' }}>{question.questionText}</strong>
                            {getRelevanceBadge(question.relevanceScore)}
                          </div>
                          
                          <div style={{ marginBottom: '0.5rem' }}>
                            <span className="tag tag-seniority">{question.seniorityLevel}</span>
                            {question.competencies.map(comp => (
                              <span 
                                key={comp} 
                                className={`tag ${question.matchingCompetencies.includes(comp) ? '' : ''}`}
                                style={question.matchingCompetencies.includes(comp) ? { 
                                  background: '#c8e6c9', 
                                  color: '#2e7d32',
                                  fontWeight: '600'
                                } : {}}
                              >
                                {comp}
                                {question.matchingCompetencies.includes(comp) && ' ✓'}
                              </span>
                            ))}
                          </div>

                          {question.interviewerNotes && (
                            <div style={{ 
                              marginTop: '0.75rem', 
                              padding: '0.75rem', 
                              background: '#fff9e6',
                              borderRadius: '4px',
                              fontSize: '0.9rem'
                            }}>
                              <strong>Interviewer Notes:</strong> {question.interviewerNotes}
                            </div>
                          )}

                          <div style={{ 
                            marginTop: '0.75rem', 
                            fontSize: '0.85rem', 
                            color: '#666' 
                          }}>
                            {question.matchReason.seniorityMatch && '✓ Seniority level matches | '}
                            Matching {question.matchReason.competencyMatchCount} of {question.matchReason.totalCompetenciesRequired} required competencies
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default SuggestionsView;
