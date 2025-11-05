import React, { useState, useEffect } from 'react';
import api from '../services/api';

function CompetenciesPage() {
  const [competencies, setCompetencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: ''
  });

  useEffect(() => {
    loadCompetencies();
  }, []);

  const loadCompetencies = async () => {
    try {
      setLoading(true);
      const data = await api.getCompetencies();
      setCompetencies(data);
      setError(null);
    } catch (err) {
      setError('Failed to load competencies: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.createCompetency(formData);
      setFormData({ name: '', description: '', category: '' });
      setShowForm(false);
      await loadCompetencies();
    } catch (err) {
      alert('Failed to create competency: ' + err.message);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Competencies Library</h2>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            Add New Competency
          </button>
        )}
      </div>

      {showForm && (
        <div className="form-card">
          <h3>Add New Competency</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Technical, Leadership, Domain"
                className="form-input"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Save Competency
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setFormData({ name: '', description: '', category: '' });
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="competencies-grid">
        {competencies.length === 0 ? (
          <div className="empty-state">
            No competencies yet. Add your first competency to get started!
          </div>
        ) : (
          competencies.map((comp) => (
            <div key={comp.competencyId} className="competency-card">
              <h3>{comp.name}</h3>
              {comp.category && (
                <span className="competency-category">{comp.category}</span>
              )}
              {comp.description && <p>{comp.description}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CompetenciesPage;
