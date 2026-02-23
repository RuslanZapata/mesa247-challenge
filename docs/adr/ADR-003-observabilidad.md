# ADR-003: Observabilidad y Tracking

## Contexto
Para operar en producción, se requiere reportar errores, medir performance y ejecutar experimentos (A/B testing) sin acoplar la UI a proveedores específicos.

## Decisión
Se implementa un módulo agnóstico `telemetry.ts` con interfaces (`track`, `identify`, `logError`).
* **Errores:** ErrorBoundary global conectado a Crashlytics (Mobile) y Sentry/Datadog (Web).
* **Experimentos:** Sistema de Feature Flags basado en persistencia local (localStorage/AsyncStorage) para asignar variantes.

## Consecuencias (Trade-offs)
* **Pros:** Evita el "vendor lock-in". Cambiar de proveedor solo requiere modificar un archivo.
* **Contras:** En el MVP actual solo hará `console.log`, requiriendo conectar los SDKs reales antes de producción.