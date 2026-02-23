import { useState, useEffect } from "react";
import { useAtom } from "jotai";
import { restaurantFiltersAtom } from "../store/filtersAtom";
import { Input } from "@/shared/ui/input";
import { Search } from "lucide-react";
import { analytics } from "@/shared/lib/analytics";

export function FilterBar() {
  const [filters, setFilters] = useAtom(restaurantFiltersAtom);
  const [localSearch, setLocalSearch] = useState(filters.q || "");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (filters.q !== localSearch) {
        setFilters((prev) => ({ 
          ...prev, 
          q: localSearch, 
          page: 1
        }));
        analytics.track('SearchPerformed', { query: localSearch });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [localSearch, setFilters, filters.q]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch(e.target.value);
  };

  const toggleOpenNow = () => {
    const newValue = !filters.filters?.isOpenNow;
    analytics.track('FilterApplied', { filter: 'isOpenNow', value: newValue });
    setFilters((prev) => ({
      ...prev,
      filters: {
        ...prev.filters,
        isOpenNow: prev.filters?.isOpenNow ? undefined : true,
      },
    }));
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Buscar restaurantes por nombre, categoría o tags..."
          value={localSearch}
          onChange={handleSearchChange}
          className="pl-10 h-12 w-full bg-white shadow-sm border-gray-200"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={toggleOpenNow}
          className={`px-4 py-2 h-12 rounded-md font-medium text-sm transition-colors border ${
            filters.filters?.isOpenNow
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
          }`}
        >
          Solo Abiertos
        </button>
      </div>
    </div>
  );
}
