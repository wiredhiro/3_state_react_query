// UserList.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchUsers, User } from './UserService';

const UserList: React.FC = () => {
  // useQueryをオプションオブジェクト形式で呼び出す
  const { data, isLoading, error } = useQuery<User[], Error>({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading users</p>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {data?.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
