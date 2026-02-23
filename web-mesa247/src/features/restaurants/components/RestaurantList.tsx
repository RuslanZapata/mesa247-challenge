import { useAtom } from "jotai";
import { restaurantFiltersAtom } from "../store/filtersAtom";
import { useRestaurants } from "../hooks/useRestaurants";
import { RestaurantCard } from "./RestaurantCard";
import { Skeleton } from "@/shared/ui/skeleton";
import { Card } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";

export function RestaurantList() {
  const [filters, setFilters] = useAtom(restaurantFiltersAtom);
  const { data, isLoading, isError, error } = useRestaurants(filters);

  const handlePageChange = (newPage: number) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="overflow-hidden p-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-start">
                <Skeleton className="h-6 w-3/5" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <Skeleton className="h-4 w-1/3 mt-1" />
            </div>

            <div className="flex flex-col gap-3">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 w-2/5" />
              <Skeleton className="h-4 w-1/3" />

              <div className="flex gap-2 mt-2">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 text-red-500 bg-red-50 rounded-md">
        <p>Error al cargar los restaurantes: {error?.message}</p>
      </div>
    );
  }

  if (!data || data.data.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        No se encontraron restaurantes.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.data.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>

      {data.totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 pt-4">
          <Button
            variant="outline"
            disabled={filters.page === 1}
            onClick={() => handlePageChange((filters.page || 1) - 1)}
          >
            Anterior
          </Button>

          <span className="text-sm font-medium">
            Página {data.page} de {data.totalPages}
          </span>

          <Button
            variant="outline"
            disabled={filters.page === data.totalPages}
            onClick={() => handlePageChange((filters.page || 1) + 1)}
          >
            Siguiente
          </Button>
        </div>
      )}
    </div>
  );
}
