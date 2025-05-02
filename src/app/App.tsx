import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './providers/query/QueryClient';
import { Router } from './Router';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}

export default App; 