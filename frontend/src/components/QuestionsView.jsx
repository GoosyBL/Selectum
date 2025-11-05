import React, { useState, useEffect } from 'react';
import { questionsApi, competenciesApi } from '../services/api';

const SENIORITY_LEVELS = ['Junior', 'Mid', 'Senior', 'Lead', 'Principal'];

function QuestionsView() {
  const [questions, setQuestions] = useState([]);
  const [competencies, setCompetencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    questionText: '',
    competencies: [],
    seniorityLevel: 'Mid',
    interviewerNotes: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [questionsRes, competenciesRes] = await Promise.all([
        questionsApi.getAll(),
        competenciesApi.getAll()
      ]);
      setQuestions(questionsRes.data.questions || []);
      setCompetencies(competenciesRes.data.competencies || []);
    } catch (err) {
      setError('Failed to load data. Please check your API configuration.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (question = null) => {
    if (question) {
      setEditingQuestion(question);
      setFormData({
        questionText: question.questionText,
        competencies: question.competencies,
        seniorityLevel: question.seniorityLevel,
        interviewerNotes: question.interviewerNotes || ''
      });
    } else {
      setEditingQuestion(null);
      setFormData({
        questionText: '',
        competencies: [],
        seniorityLevel: 'Mid',
        interviewerNotes: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingQuestion(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingQuestion) {
        await questionsApi.update(editingQuestion.id, formData);
      } else {
        await questionsApi.create(formData);
      }
      closeModal();
      loadData();
    } catch (err) {
      setError('Failed to save question');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await questionsApi.delete(id);
        loadData();
      } catch (err) {
        setError('Failed to delete question');
        console.error(err);
      }
    }
  };

  const handleCompetencyToggle = (competencyName) => {
    setFormData(prev => ({
      ...prev,
      competencies: prev.competencies.includes(competencyName)
        ? prev.competencies.filter(c => c !== competencyName)
        : [...prev.competencies, competencyName]
    }));
  };

  if (loading) {
    return <div className="view-container"><div className="loading">Loading questions...</div></div>;
  }

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Interview Questions</h2>
        <button className="btn btn-primary" onClick={() => openModal()}>
          + Add Question
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {questions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <p>No questions yet. Add your first interview question!</p>
        </div>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Question</th>
              <th>Competencies</th>
              <th>Seniority</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {questions.map(question => (
              <tr key={question.id}>
                <td>{question.questionText}</td>
                <td>
                  {question.competencies.map(comp => (
                    <span key={comp} className="tag">{comp}</span>
                  ))}
                </td>
                <td>
                  <span className="tag tag-seniority">{question.seniorityLevel}</span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn btn-secondary"
                      onClick={() => openModal(question)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(question.id)}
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
              <h3>{editingQuestion ? 'Edit Question' : 'Add Question'}</h3>
              <button className="close-button" onClick={closeModal}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Question Text *</label>
                <textarea
                  className="form-control"
                  value={formData.questionText}
                  onChange={e => setFormData({ ...formData, questionText: e.target.value })}
                  required
                  placeholder="Enter your interview question..."
                />
              </div>

              <div className="form-group">
                <label>Competencies *</label>
                {competencies.length === 0 ? (
                  <p style={{ color: '#999' }}>No competencies available. Add some in the Competencies tab first.</p>
                ) : (
                  <div className="checkbox-group">
                    {competencies.map(comp => (
                      <div key={comp.id} className="checkbox-item">
                        <input
                          type="checkbox"
                          id={`comp-${comp.id}`}
                          checked={formData.competencies.includes(comp.name)}
                          onChange={() => handleCompetencyToggle(comp.name)}
                        />
                        <label htmlFor={`comp-${comp.id}`}>{comp.name}</label>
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

              <div className="form-group">
                <label>Interviewer Notes</label>
                <textarea
                  className="form-control"
                  value={formData.interviewerNotes}
                  onChange={e => setFormData({ ...formData, interviewerNotes: e.target.value })}
                  placeholder="Add guidance or tips for interviewers..."
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingQuestion ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionsView;
