import { FilterBar } from '@/features/restaurants/components/FilterBar';
import { RestaurantList } from '@/features/restaurants/components/RestaurantList';

export function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center md:text-left">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Descubre los mejores restaurantes
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          Encuentra y reserva tu próxima experiencia gastronómica.
        </p>
      </div>
      
      {/* Aquí irá la barra de búsqueda y filtros en el siguiente paso */}
      <FilterBar />
      <RestaurantList />
    </main>
  );
}