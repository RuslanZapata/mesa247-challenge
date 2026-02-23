export interface Restaurant {
  id: string;
  name: string;
  category: string;
  priceRange: string;
  rating: number;
  tags: string[];
  isOpenNow: boolean;
  distance: number;
  tenantId: string;
  country: string;
  currency: string;
  timezone: string;
}

export interface GetRestaurantsParams {
  q?: string;
  filters?: {
    category?: string;
    isOpenNow?: boolean;
    minRating?: number;
  };
  sort?: 'rating_desc' | 'distance_asc' | 'price_asc';
  page?: number;
  pageSize?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}