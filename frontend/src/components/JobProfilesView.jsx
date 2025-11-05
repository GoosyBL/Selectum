import React, { useState, useEffect } from 'react';
import { jobProfilesApi, competenciesApi } from '../services/api';

const SENIORITY_LEVELS = ['Junior', 'Mid', 'Senior', 'Lead', 'Principal'];

function JobProfilesView() {
  const [jobProfiles, setJobProfiles] = useState([]);
  const [competencies, setCompetencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingProfile, setEditingProfile] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requiredCompetencies: [],
    seniorityLevel: 'Mid',
    department: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [profilesRes, competenciesRes] = await Promise.all([
        jobProfilesApi.getAll(),
        competenciesApi.getAll()
      ]);
      setJobProfiles(profilesRes.data.jobProfiles || []);
      setCompetencies(competenciesRes.data.competencies || []);
    } catch (err) {
      setError('Failed to load data. Please check your API configuration.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (profile = null) => {
    if (profile) {
      setEditingProfile(profile);
      setFormData({
        title: profile.title,
        description: profile.description || '',
        requiredCompetencies: profile.requiredCompetencies,
        seniorityLevel: profile.seniorityLevel,
        department: profile.department || ''
      });
    } else {
      setEditingProfile(null);
      setFormData({
        title: '',
        description: '',
        requiredCompetencies: [],
        seniorityLevel: 'Mid',
        department: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProfile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProfile) {
        await jobProfilesApi.update(editingProfile.id, formData);
      } else {
        await jobProfilesApi.create(formData);
      }
      closeModal();
      loadData();
    } catch (err) {
      setError('Failed to save job profile');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job profile?')) {
      try {
        await jobProfilesApi.delete(id);
        loadData();
      } catch (err) {
        setError('Failed to delete job profile');
        console.error(err);
      }
    }
  };

  const handleCompetencyToggle = (competencyName) => {
    setFormData(prev => ({
      ...prev,
      requiredCompetencies: prev.requiredCompetencies.includes(competencyName)
        ? prev.requiredCompetencies.filter(c => c !== competencyName)
        : [...prev.requiredCompetencies, competencyName]
    }));
  };

  if (loading) {
    return <div className="view-container"><div className="loading">Loading job profiles...</div></div>;
  }

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Job Profiles</h2>
        <button className="btn btn-primary" onClick={() => openModal()}>
          + Create Profile
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {jobProfiles.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💼</div>
          <p>No job profiles yet. Create your first job profile!</p>
        </div>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Department</th>
              <th>Required Competencies</th>
              <th>Seniority</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobProfiles.map(profile => (
              <tr key={profile.id}>
                <td><strong>{profile.title}</strong></td>
                <td>{profile.department || '-'}</td>
                <td>
                  {profile.requiredCompetencies.map(comp => (
                    <span key={comp} className="tag">{comp}</span>
                  ))}
                </td>
                <td>
                  <span className="tag tag-seniority">{profile.seniorityLevel}</span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn btn-secondary"
                      onClick={() => openModal(profile)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(profile.id)}
                    >
                      Delete
                    </button>
                  </div>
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
              <h3>{editingProfile ? 'Edit Job Profile' : 'Create Job Profile'}</h3>
              <button className="close-button" onClick={closeModal}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Job Title *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  required
                  placeholder="e.g., Senior Scrum Master, Frontend Developer"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-control"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the role..."
                />
              </div>

              <div className="form-group">
                <label>Department</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.department}
                  onChange={e => setFormData({ ...formData, department: e.target.value })}
                  placeholder="e.g., Engineering, Product, Design"
                />
              </div>

              <div className="form-group">
                <label>Required Competencies *</label>
                {competencies.length === 0 ? (
                  <p style={{ color: '#999' }}>No competencies available. Add some in the Competencies tab first.</p>
                ) : (
                  <div className="checkbox-group">
                    {competencies.map(comp => (
                      <div key={comp.id} className="checkbox-item">
                        <input
                          type="checkbox"
                          id={`profile-comp-${comp.id}`}
                          checked={formData.requiredCompetencies.includes(comp.name)}
                          onChange={() => handleCompetencyToggle(comp.name)}
                        />
                        <label htmlFor={`profile-comp-${comp.id}`}>{comp.name}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Seniority Level *</label>
                <select
                  className="form-control"
                  value={formData.seniorityLevel}
                  onChange={e => setFormData({ ...formData, seniorityLevel: e.target.value })}
                  required
                >
                  {SENIORITY_LEVELS.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingProfile ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobProfilesView;
