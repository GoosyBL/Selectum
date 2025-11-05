// API Service - handles all backend communication
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      
      if (response.status === 204) {
        return null;
      }
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'An error occurred');
      }
      
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Questions API
  async getQuestions(filters = {}) {
    const params = new URLSearchParams();
    if (filters.seniorityLevel) params.append('seniorityLevel', filters.seniorityLevel);
    if (filters.competencies) params.append('competencies', filters.competencies.join(','));
    
    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/questions${query}`);
  }

  async createQuestion(questionData) {
    return this.request('/questions', {
      method: 'POST',
      body: JSON.stringify(questionData),
    });
  }

  async updateQuestion(questionId, questionData) {
    return this.request(`/questions/${questionId}`, {
      method: 'PUT',
      body: JSON.stringify(questionData),
    });
  }

  async deleteQuestion(questionId) {
    return this.request(`/questions/${questionId}`, {
      method: 'DELETE',
    });
  }

  // Competencies API
  async getCompetencies() {
    return this.request('/competencies');
  }

  async createCompetency(competencyData) {
    return this.request('/competencies', {
      method: 'POST',
      body: JSON.stringify(competencyData),
    });
  }

  // Job Profiles API
  async getJobProfiles() {
    return this.request('/profiles');
  }

  async getJobProfile(profileId) {
    return this.request(`/profiles/${profileId}`);
  }

  async createJobProfile(profileData) {
    return this.request('/profiles', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
  }

  async updateJobProfile(profileId, profileData) {
    return this.request(`/profiles/${profileId}`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async deleteJobProfile(profileId) {
    return this.request(`/profiles/${profileId}`, {
      method: 'DELETE',
    });
  }

  // Matching API
  async getSuggestedQuestions(profileId) {
    return this.request(`/profiles/${profileId}/suggested-questions`);
  }
}

export default new ApiService();
