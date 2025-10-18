# 🏛️ MANIFIESTO DE SOBERANÍA E INTEROPERABILIDAD DEL ECOSISTEMA RAZ v1.0

## 1. 📜 Preámbulo y Filosofía Raíz

Este documento es el **Tratado Constitucional** que une los dominios soberanos de **RAZSMART** (Inteligencia de Negocios) y **RAZGEO** (Inteligencia Geoespacial). Su propósito es establecer un ADN Arquitectónico Común, garantizando que, aunque operen como sistemas independientes, evolucionen en perfecta sincronía para una futura integración sin fricción.

**Ambos proyectos, y todos los futuros dominios bajo el ecosistema RAZ, se adhieren incondicionalmente a los siguientes pilares.** La violación de estos principios se considera una violación arquitectónica fundamental.

---

## 2. 🏛️ Los Cuatro Pilares de la Interoperabilidad Soberana

*Cada pilar es un contrato innegociable entre los dominios hermanos.*

### Pilar I: 🧬 El Léxico Común (Contratos de Datos Transversales)
*(Hablaremos el mismo idioma)*

1.  **Fuente de Verdad de Tipos Compartidos:** Se creará y mantendrá una librería central, `@raz/shared-contracts`, que será la Única Fuente de Verdad (SSoT) para los tipos de datos y schemas de validación que se cruzan entre dominios.
2.  **Contenido del Léxico:** Esta librería contendrá exclusivamente:
    *   Identificadores comunes (ej. `CnpjBasicoSchema`).
    *   Tipos primitivos transversales (ej. `GeoCoordinatesSchema`).
    *   Contratos de API compartidos (ej. `ApiErrorResponseSchema`).
3.  **Adopción Obligatoria:** Todos los aparatos en RAZSMART y RAZGEO **DEBEN** importar estos tipos desde `@raz/shared-contracts`. Queda terminantemente prohibida la duplicación o redefinición local de un contrato compartido.

### Pilar II: 📡 La Conciencia Unificada (Observabilidad y Telemetría)
*(Veremos el ecosistema como un todo)*

1.  **Sistema de Telemetría Único:** Existirá un único paquete de observabilidad, `@raz/shared-telemetry`, que será consumido por todos los aparatos en todos los dominios. Este paquete estandarizará el formato de los logs (JSON), los niveles (info, warn, error) y los métodos de traza.
2.  **Trazabilidad de Frontera a Frontera:** Toda petición que cruce la frontera entre RAZSMART y RAZGEO **DEBE** propagar un `traceId` (identificador de traza). Esto nos permitirá seguir el ciclo de vida completo de una operación a través de múltiples servicios, lo cual es innegociable para la depuración y el análisis de rendimiento.

### Pilar III: 🛂 Las Embajadas Digitales (Fronteras de API Explícitas)
*(Nuestras naciones se comunican a través de canales formales)*

1.  **Comunicación Exclusiva por API:** La interacción entre los dominios RAZSMART y RAZGEO se realizará **única y exclusivamente** a través de APIs RESTful (o GraphQL si se define en el futuro) bien definidas. Queda prohibido el acceso directo a la base de datos de un dominio hermano.
2.  **Contratos de API Soberanos:** Cada dominio **DEBE** mantener un documento `api-contract.md` en su carpeta `/.docs`. Este documento definirá explícitamente cada endpoint, su método HTTP, parámetros, y los schemas de Zod para las peticiones y respuestas, utilizando los tipos de `@raz/shared-contracts` cuando sea aplicable.
3.  **Validación Rigurosa en la Frontera:** Cada API **DEBE** validar el 100% de las peticiones entrantes contra su schema de Zod. Ningún dato no validado puede ingresar al dominio.

### Pilar IV: 🎭 La Orquestación Centralizada (Patrón Backend-for-Frontend)
*(El director de orquesta simplifica la sinfonía)*

1.  **El Orquestador Designado:** La aplicación de cara al usuario (inicialmente, la aplicación Next.js de RAZSMART) actuará como el "Backend-for-Frontend" (BFF). Es el único punto de entrada para las peticiones del cliente final.
2.  **Flujo de Datos Orquestado:** Cuando la UI necesite datos combinados (ej. datos de una empresa y su ubicación en un mapa), el flujo será el siguiente:
    *   a. El Frontend realiza una única llamada a la API de su BFF (RAZSMART).
    *   b. El BFF, desde el servidor, realiza las llamadas necesarias a su propia lógica de negocio y a las APIs de otros dominios (RAZGEO).
    *   c. El BFF combina, transforma y adapta los datos en una respuesta única y optimizada para el consumo del Frontend.
3.  **Beneficios Innegociables:** Este patrón:
    *   **Simplifica** la lógica del cliente (navegador), haciéndolo más rápido y ligero.
    *   **Aumenta la seguridad** al ocultar la complejidad de la arquitectura de microservicios interna.
    *   **Mejora el rendimiento** al reducir el número de peticiones de red del cliente.

---
