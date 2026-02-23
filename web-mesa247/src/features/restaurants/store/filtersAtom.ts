import { atomWithHash } from 'jotai-location';
import type { GetRestaurantsParams } from '../types';

export const initialFilters: GetRestaurantsParams = {
  q: '',
  page: 1,
  pageSize: 9,
  filters: {
    isOpenNow: undefined,
  },
};

export const restaurantFiltersAtom = atomWithHash<GetRestaurantsParams>(
  'filters', 
  initialFilters
);