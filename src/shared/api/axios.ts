import axios from 'axios';

export const BASE_URL = 'YOUR_API_BASE_URL';

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // 토큰이 필요한 경우 여기서 처리
    const token = ''; // TODO: 토큰 저장소에서 가져오기
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // 에러 처리 (401, 403 등)
    return Promise.reject(error);
  }
); 