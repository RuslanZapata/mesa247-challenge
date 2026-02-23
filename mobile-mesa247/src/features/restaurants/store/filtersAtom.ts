import { atom } from 'jotai';
import { GetRestaurantsParams } from '../types';

export const initialFilters: GetRestaurantsParams = {
  q: '',
  filters: {
    isOpenNow: undefined,
  },
};

export const restaurantFiltersAtom = atom<GetRestaurantsParams>(initialFilters);
