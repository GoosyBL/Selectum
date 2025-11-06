// const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
const API_URL = 'https://9ik5kkjevj.execute-api.eu-west-2.amazonaws.com/Prod';
console.log('API_URL:', API_URL); // Add this line to debug

// Create axios-like wrapper using fetch
const api = {
  get: async (url) => {
    const response = await fetch(`${API_URL}${url}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return { data: await response.json() };
  },
  post: async (url, data) => {
    const response = await fetch(`${API_URL}${url}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return { data: await response.json() };
  },
  put: async (url, data) => {
    const response = await fetch(`${API_URL}${url}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return { data: await response.json() };
  },
  delete: async (url) => {
    const response = await fetch(`${API_URL}${url}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return { data: await response.json() };
  }
};

// Questions API
export const questionsApi = {
  getAll: () => api.get('/questions'),
  getById: (id) => api.get(`/questions/${id}`),
  create: (data) => api.post('/questions', data),
  update: (id, data) => api.put(`/questions/${id}`, data),
  delete: (id) => api.delete(`/questions/${id}`)
};

// Competencies API
export const competenciesApi = {
  getAll: () => api.get('/competencies'),
  create: (data) => api.post('/competencies', data),
  delete: (id) => api.delete(`/competencies/${id}`)
};

// Job Profiles API
export const jobProfilesApi = {
  getAll: () => api.get('/job-profiles'),
  getById: (id) => api.get(`/job-profiles/${id}`),
  create: (data) => api.post('/job-profiles', data),
  update: (id, data) => api.put(`/job-profiles/${id}`, data),
  delete: (id) => api.delete(`/job-profiles/${id}`)
};

// Suggestions API
export const suggestionsApi = {
  getForJobProfile: (jobProfileId) => api.get(`/suggestions/${jobProfileId}`)
};

const apiClient = api;
export default apiClient;