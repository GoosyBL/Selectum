import React, { useState, useEffect } from 'react';
import { competenciesApi } from '../services/api';

function CompetenciesView() {
  const [competencies, setCompetencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'General'
  });

  useEffect(() => {
    loadCompetencies();
  }, []);

  const loadCompetencies = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await competenciesApi.getAll();
      setCompetencies(response.data.competencies || []);
    } catch (err) {
      setError('Failed to load competencies. Please check your API configuration.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openModal = () => {
    setFormData({
      name: '',
      description: '',
      category: 'General'
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await competenciesApi.create(formData);
      closeModal();
      loadCompetencies();
    } catch (err) {
      setError('Failed to create competency');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this competency? This may affect existing questions and job profiles.')) {
      try {
        await competenciesApi.delete(id);
        loadCompetencies();
      } catch (err) {
        setError('Failed to delete competency');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <div className="view-container"><div className="loading">Loading competencies...</div></div>;
  }

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Competencies</h2>
        <button className="btn btn-primary" onClick={openModal}>
          + Add Competency
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {competencies.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎯</div>
          <p>No competencies yet. Add competencies to categorize your questions!</p>
        </div>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {competencies.map(comp => (
              <tr key={comp.id}>
                <td><strong>{comp.name}</strong></td>
                <td>{comp.description || '-'}</td>
                <td><span className="tag">{comp.category}</span></td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(comp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Competency</h3>
              <button className="close-button" onClick={closeModal}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="e.g., Agile Methodology, Leadership, Python"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-control"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe this competency..."
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Technical, Behavioral, Domain Knowledge"
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CompetenciesView;
