import axios from 'axios';


const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    
    if (error.response) {
      console.error('API Error Status:', error.response.status);
      
     
      const errorMessage = error.response.status === 500 
        ? "خطأ داخلي من السيرفر - قد يكون بسبب محاولة تعديل عنصر وهمي" 
        : (error.response.data.message || 'Server error occurred');
        
      throw new Error(errorMessage);
    } else if (error.request) {
      console.error('Network Error:', error.request);
      throw new Error('مشكلة في الشبكة - تأكدي من اتصال الإنترنت أو الـ VPN');
    } else {
      throw error;
    }
  }
);