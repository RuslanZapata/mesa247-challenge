# AI Log - Mesa247 B2C Challenge

## Herramienta y Proveedor
* **Modelo:** Gemini 3.0
* **Provider:** Google

## Registro de Interacción (Prompts y Validación)
A continuación se detallan los hitos clave donde se utilizó IA para acelerar el desarrollo:

1.  **ADRs Técnicos:** Pedí borradores para los Architectural. Validé que las justificaciones reflejaran los tradeoffs reales de usar Jotai frente a otras alternativas de estado.
2.  **Modelado de Datos:** Solicité un Mock JSON de restaurantes.
3.  **Fake API:** Pedí implementar una capa de servicios con `setTimeout` aleatorio. Validé que soportara los parámetros `q`, `filters` y `page` requeridos para la simulación.
4.  **Debounce Logic:** Solicité una estrategia de debounce para la búsqueda en Web. Validé que el estado local fuera fluido y que la petición a la API se disparara solo tras 500ms de inactividad.
5.  **Configuración de Expo Router:** Pedí la estructura de navegación en Mobile. Validé que se usara una combinación de Stack y Tabs para ofrecer una experiencia de usuario nativa profesional.
6.  **Capa de Telemetría:** Pedí una interfaz agnóstica para tracking. Validé que los eventos disparados (`SearchPerformed`, `FilterApplied`) coincidieran con los solicitados en el PDF.
7.  **Skeletons & UX:** Solicité componentes de carga para la versión Web. Validé que la geometría del Skeleton coincidiera con las Cards reales para evitar el Layout Shift.

## Decisiones NO delegadas a la IA
De acuerdo a lo solicitado, estas decisiones fueron tomadas íntegramente por mi criterio como desarrollador:

* **Arquitectura FDA:** La decisión de separar el código en capas (api, hooks, components, styles) para evitar el "todo en components" fue impuesta por mi criterio técnico para asegurar mantenibilidad.
* **Separación de Estilos en Mobile:** Rechacé el estilo embebido en componentes. Decidí separar los `StyleSheet` en archivos específicos para mejorar la legibilidad y el orden del proyecto.
* **Diseño de Estado Híbrido:** Decidí manualmente qué filtros persistir en la URL (Web) y cuáles mantener en el estado global de Jotai para optimizar el rendimiento y la compartición de enlaces.
* **Estrategia de Error Handling:** Configuré manualmente los límites de error (Error Boundaries) para asegurar que el fallo del 5% de la Fake API fuera manejado con gracia en la UI.