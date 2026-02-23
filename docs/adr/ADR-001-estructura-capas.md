# ADR-001: Estructura del Proyecto y Capas

## Contexto
El desarrollo de un marketplace B2C requiere una base de código que escale (nuevas features como reservas o reviews) manteniendo una buena DevExperience.

## Decisión
Se adopta una **Feature-Driven Architecture (FDA)** estructurada en capas funcionales (`app/`, `features/`, `shared/`). Se aisla el dominio principal (`restaurants`) con su propia API, tipos y componentes. Se descarta una Clean Architecture estricta por requerir demasiada verbosidad que no aporta valor en este MVP.

## Consecuencias (Trade-offs)
* **Pros:** Alta cohesión y escalabilidad clara para el equipo. Todo lo relacionado a "Restaurantes" vive junto.
* **Contras:** Requiere disciplina para no mezclar lógica de dominio dentro de la carpeta `shared/`.