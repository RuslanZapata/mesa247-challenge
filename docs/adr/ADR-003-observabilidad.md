# ADR-003: Observabilidad, Tracking y Experimentos

## Contexto
Un marketplace B2C requiere visibilidad sobre el comportamiento del usuario, estabilidad del sistema y capacidad de iteración mediante experimentos A/B. Se necesita una solución que escale sin acoplar la lógica de negocio a proveedores externos.

## Decisión
Se implementa una capa de abstracción en `src/shared/lib/` que centraliza la telemetría y los experimentos:

* **Tracking (`analytics.ts`):** Interfaz unificada con métodos `track`, `identify` y `screen`. Permite el cambio de proveedores (Mixpanel, Amplitude, Firebase) sin tocar componentes de UI.
* **Errores:** Uso de **Error Boundaries** para capturar fallos de renderizado. En Mobile, se define la integración con **Firebase Crashlytics** para reportes de logs no fatales.
* **Experimentos:** Sistema de **Feature Flags** manual basado en persistencia local. Esto permite ejecutar pruebas A/B (ej. variantes de Card de restaurante) con asignación determinística por usuario.

## Consecuencias (Trade-offs)
* **Pros:** Cumple con el requerimiento de observabilidad para producción. Facilita el "Growth" al permitir medir eventos como `SearchPerformed` o `FilterApplied` de forma inmediata.
* **Contras:** La implementación actual es un "Stub" (console.log). Se requiere implementar la lógica de "Clean-up" para experimentos finalizados para evitar deuda técnica en el código.