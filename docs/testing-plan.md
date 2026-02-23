# Plan de Testing y Uso de IA

## 1. Estrategia de Testing
Para asegurar la escalabilidad de Mesa247, propongo una pirámide de pruebas balanceada:

* **Unit Testing (Vitest / Jest):** Foco en la lógica de la `Fake API` (paginación, ordenamiento) y transformaciones de datos.
* **Integration Testing (React Testing Library):** Verificación de flujos de búsqueda con debounce y actualización de átomos de Jotai.
* **E2E Testing (Playwright / Detox):** Pruebas de flujos críticos como "Búsqueda -> Filtro -> Ver Detalle" para asegurar la integridad de la navegación.

## 2. Casos Críticos
* **Filtros y Paginación:** Validar que al cambiar un filtro se resetee la página a 1.
* **Caching:** Verificar que TanStack Query no re-feteche datos innecesariamente (staleTime).
* **Feature Flags:** Asegurar que la UI renderice la variante correcta (A o B) sin errores de hidratación.

## 3. Uso de IA en el proceso
* **Generación de Mocks:** Uso de IA para crear sets de datos de restaurantes realistas (Multi-país/Multi-moneda).
* **Boilerplate de Tests:** Generación de estructuras base para tests unitarios basados en tipos de TS.
* **No delegable:** La lógica de navegación compleja en Mobile y la validación final de accesibilidad se mantienen como revisión manual humana.