import axios from 'axios';

const API_BASE_URL = 'http://localhost:5010/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const registerBusiness = (data) => api.post('/register', data);

export const selectModel = (formData) => api.post('/select_model', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

export const saveRequirements = (data) => api.post('/requirements', data);

export const getSummary = (businessId) => api.get(`/summary/${businessId}`);

export const triggerMockTrain = () => api.post('/mock_train');

export default api;
