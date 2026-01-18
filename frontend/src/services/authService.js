import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const login = (email, password) => {
  return axios.post(`${API_URL}/login`, { email, password });
};

const signup = (email, password) => {
  return axios.post(`${API_URL}/signup`, { email, password });
};

const forgotPassword = (email) => {
  return axios.post(`${API_URL}/forgot-password`, { email });
};

const getProtectedData = (token) => {
  return axios.get(`${API_URL}/protected`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export default {
  login,
  signup,
  forgotPassword,
  getProtectedData,
};