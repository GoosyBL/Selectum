import React, { useState, useEffect } from 'react';
import api from '../services/api';
import QuestionForm from '../components/QuestionForm';
import QuestionList from '../components/QuestionList';

function QuestionsPage() {
  const [questions, setQuestions] = useState([]);
  const [competencies, setCompetencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [questionsData, competenciesData] = await Promise.all([
        api.getQuestions(),
        api.getCompetencies()
      ]);
      setQuestions(questionsData);
      setCompetencies(competenciesData);
      setError(null);
    } catch (err) {
      setError('Failed to load data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveQuestion = async (questionData) => {
    try {
      if (editingQuestion) {
        await api.updateQuestion(editingQuestion.questionId, questionData);
      } else {
        await api.createQuestion(questionData);
      }
      await loadData();
      setShowForm(false);
      setEditingQuestion(null);
    } catch (err) {
      alert('Failed to save question: ' + err.message);
    }
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setShowForm(true);
  };

  const handleDeleteQuestion = async (questionId) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await api.deleteQuestion(questionId);
        await loadData();
      } catch (err) {
        alert('Failed to delete question: ' + err.message);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingQuestion(null);
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Interview Questions</h2>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            Add New Question
          </button>
        )}
      </div>

      {showForm ? (
        <QuestionForm
          question={editingQuestion}
          competencies={competencies}
          onSave={handleSaveQuestion}
          onCancel={handleCancel}
        />
      ) : (
        <QuestionList
          questions={questions}
          competencies={competencies}
          onEdit={handleEditQuestion}
          onDelete={handleDeleteQuestion}
        />
      )}
    </div>
  );
}

export default QuestionsPage;
