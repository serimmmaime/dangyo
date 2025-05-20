import api from './api';

export const getAllGlucose = (userId: number) =>
  api.get('/glucose/all', {
    headers: {
      'X-User-Id': userId,
    },
  });

export const requestDexcomAuth = async () => {
  try {
    const response = await api.get('/glucose/auth');
    return response;
  } catch (error: any) {
    // 상세한 에러 정보 로깅
    console.error('Dexcom Auth Error Details:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      headers: error.response?.headers,
      config: error.config,
    });

    // 에러 객체 재구성
    const enhancedError = {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      isNetworkError: !error.response,
      isTimeout: error.code === 'ECONNABORTED',
      isServerError: error.response?.status >= 500,
      isClientError: error.response?.status >= 400 && error.response?.status < 500,
      originalError: error
    };

    throw enhancedError;
  }
}; 