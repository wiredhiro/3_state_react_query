// App.tsx
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import UserList from './UserList';

// QueryClientのインスタンスを作成
const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>React Query User List Example</h1>
        <UserList />
      </div>
    </QueryClientProvider>
  );
};

export default App;
