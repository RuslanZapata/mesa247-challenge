# ADR-002: Server state + caching + estado global

## Contexto
Mezclar el estado de la API con el estado de la UI genera problemas de performance y re-renders innecesarios en un catálogo grande.

## Decisión
Se separan las responsabilidades:
1. **Server State (TanStack Query):** Maneja la data asíncrona de la "Fake API", caching, paginación e invalidación.
2. **UI Global State (Jotai):** Maneja estados efímeros (ej. tema visual, apertura de modales).
3. **URL State:** Filtros y parámetros de búsqueda van en la URL para permitir enlaces compartibles.

## Consecuencias (Trade-offs)
* **Pros:** TanStack Query elimina la necesidad de guardar datos en el estado global.
* **Contras:** Requiere sincronizar los inputs del formulario con la URL mediante debouncing para evitar peticiones excesivas.