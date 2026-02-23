import { atom } from 'jotai';
import type { GetRestaurantsParams } from '../types';

// Estado inicial de nuestros filtros
export const initialFilters: GetRestaurantsParams = {
  q: '',
  filters: {
    isOpenNow: undefined,
  },
};

// Creamos el átomo. Esto actuará como nuestra "fuente de la verdad" global para la UI.
export const restaurantFiltersAtom = atom<GetRestaurantsParams>(initialFilters);