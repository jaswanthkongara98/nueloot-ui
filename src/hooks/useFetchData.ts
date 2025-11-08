 import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../services/api';
import { User } from '../types';


export const useFetchData = () => {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });
};