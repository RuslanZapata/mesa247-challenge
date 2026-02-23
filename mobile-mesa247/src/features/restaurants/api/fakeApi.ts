import { restaurantsMock } from "./mockData";
import type {
  GetRestaurantsParams,
  PaginatedResponse,
  Restaurant,
} from "../types.tsx";

export const fakeApi = {
  getRestaurants: async (
    params: GetRestaurantsParams = {},
  ): Promise<PaginatedResponse<Restaurant>> => {
    const delay = Math.floor(Math.random() * (600 - 200 + 1)) + 200;
    await new Promise((resolve) => setTimeout(resolve, delay));

    if (Math.random() < 0.05) {
      throw new Error(
        "Internal Server Error - Simulación de fallo en Fake API",
      );
    }

    let results: Restaurant[] = [...restaurantsMock];

    if (params.q) {
      const query = params.q.toLowerCase();
      results = results.filter(
        (r) =>
          r.name.toLowerCase().includes(query) ||
          r.category.toLowerCase().includes(query),
      );
    }

    if (params.filters) {
      if (params.filters.category) {
        results = results.filter(
          (r) => r.category === params.filters?.category,
        );
      }
      if (params.filters.isOpenNow !== undefined) {
        results = results.filter(
          (r) => r.isOpenNow === params.filters?.isOpenNow,
        );
      }
      if (params.filters.minRating) {
        results = results.filter((r) => r.rating >= params.filters!.minRating!);
      }
    }

    if (params.sort === "rating_desc")
      results.sort((a, b) => b.rating - a.rating);
    if (params.sort === "distance_asc")
      results.sort((a, b) => a.distance - b.distance);
    if (params.sort === "price_asc")
      results.sort((a, b) => a.priceRange.length - b.priceRange.length);

    const page = params.page || 1;
    const pageSize = params.pageSize || 10;
    const startIndex = (page - 1) * pageSize;
    const paginatedResults = results.slice(startIndex, startIndex + pageSize);

    return {
      data: paginatedResults,
      total: results.length,
      page,
      pageSize,
      totalPages: Math.ceil(results.length / pageSize),
    };
  },

  getRestaurantById: async (id: string): Promise<Restaurant> => {
    const delay = Math.floor(Math.random() * (600 - 200 + 1)) + 200;
    await new Promise((resolve) => setTimeout(resolve, delay));

    const restaurant = restaurantsMock.find((r) => r.id === id);
    if (!restaurant) throw new Error("Restaurante no encontrado");

    return restaurant;
  },
};
