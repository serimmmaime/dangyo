import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      retryDelay: 1000,
      staleTime: 60 * 1000, // 1분
      gcTime: 60 * 5 * 1000, // 5분
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
}); 