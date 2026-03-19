import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export const analyzeReview = async (text) => {
  const response = await axios.post(`${API_URL}/analyze`, { text });
  return response.data;
};

export const getHistory = async () => {
  const response = await axios.get(`${API_URL}/history`);
  return response.data.history;
};

export const getAnalytics = async () => {
  const response = await axios.get(`${API_URL}/analytics`);
  return response.data;
};

export const submitFeedback = async (predictionId, isCorrect) => {
  const response = await axios.post(`${API_URL}/feedback`, {
    prediction_id: predictionId,
    is_correct: isCorrect
  });
  return response.data;
};
