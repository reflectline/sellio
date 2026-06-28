import * as axios from "axios";



export const ollamaInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL_OLLAMA,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
})

ollamaInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);