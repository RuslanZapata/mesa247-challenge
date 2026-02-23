import { useQuery } from '@tanstack/react-query';
import { fakeApi } from '../api/fakeApi';
import type { GetRestaurantsParams } from '../types.tsx';

export const useRestaurants = (params: GetRestaurantsParams) => {
  return useQuery({
    queryKey: ['restaurants', params],
    queryFn: () => fakeApi.getRestaurants(params),
  });
};