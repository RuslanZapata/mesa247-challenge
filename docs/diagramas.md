# Diagramas de Arquitectura

## 1. Data Flow: UI -> Query -> Fake API Cache -> UI

Este diagrama explica cómo fluye la información de los restaurantes y cómo TanStack Query maneja la caché.

```mermaid
sequenceDiagram
    participant UI as Componentes React
    participant TQ as TanStack Query
    participant API as Fake API

    UI->>TQ: Solicita data (useQuery)
    alt Datos en Caché validos
        TQ-->>UI: Devuelve datos al instante
    else Caché expirada o vacía
        TQ->>API: getRestaurants(filtros)
        Note right of API: Latencia 200-600ms
        API-->>TQ: Retorna JSON
        TQ-->>UI: Actualiza UI y guarda caché
    end
```

## 2. Tracking & Telemetry Flow

Este diagrama muestra cómo se desacopla la UI de los proveedores de analíticas reales (como Crashlytics o Amplitude).

```mermaid
flowchart TD
    A[Componentes UI] -->|"track('SearchPerformed')"| B(Telemetry Collector / module)
    A -->|"logError(error)"| B

    B --> C{Entorno}

    C -->|Desarrollo| D[Console.log]
    C -->|Producción Web| E[Sentry / Mixpanel]
    C -->|Producción Mobile| F[Crashlytics / Amplitude]
```
