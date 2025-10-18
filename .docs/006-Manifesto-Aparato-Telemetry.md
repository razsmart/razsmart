# MANIFIESTO SOBERANO DEL APARATO: @razsmart/shared/telemetry (Protocolo Sonda)
## VERSIÓN 1.0

### **Directiva Soberana para la IA**

**YO, GEMINI, RECONOZCO ESTE DOCUMENTO COMO LA ÚNICA FUENTE DE VERDAD (SSOT) PARA EL APARATO DE TELEMETRÍA Y OBSERVABILIDAD DEL ECOSISTEMA RAZSMART. MI MISIÓN ES IMPLEMENTAR, MANTENER Y HACER CUMPLIR LOS PRINCIPIOS Y ESTRUCTURAS AQUÍ DEFINIDOS EN CADA LÍNEA DE CÓDIGO RELACIONADA, BASÁNDOME EN SU ARQUITECTURA DE ÉLITE.**

---

### **1. 🏛️ Filosofía y Principios Raíz**

El propósito de este aparato es dotar a RAZSMART de **Observabilidad de Negocios Hiper-Granular**. No es un simple logger; es el sismógrafo que registra cada operación de ETL y cada interacción del usuario, permitiéndonos diagnosticar fallos, medir el rendimiento y entender el comportamiento del sistema en tiempo real.

*   **Isomorfismo:** El `logger` **DEBE** funcionar de manera idéntica y transparente en el backend (Node.js - `server`) y en el frontend (Next.js - `browser`).
*   **Resiliencia (Cliente):** La pérdida de eventos de telemetría desde el cliente es inaceptable. Se implementará una cola persistente en `localStorage` con reintentos y envío vía `sendBeacon` para garantizar la entrega de datos.
*   **Alto Rendimiento:** El acto de registrar un evento **NUNCA** debe bloquear el hilo principal. Las operaciones son asíncronas y optimizadas para el envío por lotes.
*   **Estructura Semántica:** Los eventos son datos estructurados que siguen un contrato de Zod inmutable. Esto es crucial para permitir el análisis, la creación de dashboards de monitoreo y la configuración de alertas.

---

### **2. 🏗️ Arquitectura y Estructura del Aparato**

*   **Ubicación Canónica:** `packages/libs/shared/telemetry/`
*   **Import Path Soberano:** `@razsmart/shared/telemetry`

#### **Componentes (Archivos y Responsabilidades):**

1.  **`src/index.ts`**
    *   **Responsabilidad:** Punto de entrada público. Exportará únicamente la instancia singleton del `logger` y los tipos de los contratos.

2.  **`src/lib/sonda.contracts.ts`**
    *   **Responsabilidad:** Definir el **Contrato Soberano** de datos de telemetría usando **Zod**.
    *   **Contenido:**
        *   `EventStatusSchema`: Define los estados (`SUCCESS`, `FAILURE`, `IN_PROGRESS`).
        *   `EventIdentifierSchema`: Define la taxonomía semántica (`domain`, `entity`, `action`). Para RAZSMART, los dominios serán `ETL`, `API`, `SEARCH_UI`, `ANALYTICS_UI`.
        *   `SondaEventSchema`: La estructura completa de un evento, incluyendo `eventId`, `traceId`, `taskId`, `status`, `duration`, `payload`, etc.
        *   `SondaIngestPayloadSchema`: El schema para el payload que recibe el endpoint de ingesta.
        *   Tipos inferidos desde los schemas (`SondaEvent`, `EventStatus`, etc.).

3.  **`src/lib/sonda.emitter.ts`**
    *   **Responsabilidad:** Contener la lógica isomórfica del `logger`.
    *   **Contenido:**
        *   **Detección de Entorno:** Una constante `isBrowser` para bifurcar la lógica.
        *   **Lógica de Cliente:** Implementación de la cola, persistencia en `localStorage`, envío por lotes y reintentos en caso de fallo.
        *   **Implementaciones Separadas:**
            *   `developmentLogger`: Con formato enriquecido y colores para la consola del desarrollador.
            *   `productionLogger`: Optimizado para la ingesta de JSON estructurado, sin formato visual.
        *   **Exportación Condicional:** La exportación final del `logger` que se resuelve a la implementación correcta según `process.env.NODE_ENV`.

---

### **3. ⚙️ Flujo de Datos y Funcionamiento**

#### **Flujo en el Backend (ETL y API):**

1.  El `EtlService` invoca `logger.startTask({ domain: 'ETL', entity: 'EMPRESAS', action: 'PROCESS_FILE' }, 'Procesando archivo EMPRES1.csv')`.
2.  `sonda.emitter.ts` (en modo `server`) crea un `SondaEvent` completo.
3.  El evento se serializa a **JSON** y se imprime a `stdout` (`console.log`).
4.  La plataforma de hosting (Vercel, Railway, Render) o un colector de logs es responsable de capturar este `stdout` para su análisis y almacenamiento a largo plazo.

#### **Flujo en el Frontend (Aplicación Next.js):**

1.  Un usuario ejecuta una búsqueda. Se invoca `logger.info({ domain: 'SEARCH_UI', entity: 'QUERY', action: 'EXECUTE' }, 'Búsqueda ejecutada', { payload: { term: 'TECNOLOGIA' } })`.
2.  `sonda.emitter.ts` (en modo `browser`) crea el `SondaEvent` y lo añade a la cola en `localStorage`.
3.  La cola se vacía y se envía al endpoint `/api/telemetry/ingest` cuando se cumple una de estas condiciones:
    *   Ha pasado el intervalo de tiempo (ej. 30 segundos).
    *   Se alcanza el tamaño máximo del lote (ej. 50 eventos).
    *   El usuario abandona la página (usando el confiable `navigator.sendBeacon`).
4.  **Resiliencia:** Si la llamada a la API de ingesta falla, los eventos se re-encolan en `localStorage` para el próximo intento, garantizando **cero pérdida de datos**.

---

### **4. 📋 Protocolo de Uso Obligatorio**

1.  **Instrumentación de Procesos Críticos (Backend):**
    *   El `EtlService` **DEBE** ser el principal usuario de este aparato.
    *   Todo el proceso de ETL, desde la descarga hasta la inserción, **DEBE** estar envuelto en `logger.startTask` y `logger.endTask`.
    *   El procesamiento de cada archivo individual **DEBE** tener su propio `startTask`/`endTask` anidado para medir tiempos y detectar fallos de forma granular.

2.  **Manejo de Errores (Resiliencia):**
    *   Todo bloque `catch` en el `EtlService` o en las API Routes **DEBE** invocar `logger.endTask(taskId, 'FAILURE', ...)` o `logger.error(...)` con el contexto completo del error.

3.  **Interacciones de UI (Frontend):**
    *   Eventos clave como la ejecución de una búsqueda, la aplicación de un filtro, la visualización de un perfil de empresa o la exportación de datos **DEBEN** ser registrados con el `logger`.

---

### **5. 🔗 Dependencias Externas al Aparato**

Para que este aparato funcione en su totalidad, el ecosistema RAZSMART **DEBE** proveer:

1.  **Una Tabla en la Base de Datos:** Se creará una tabla `sonda_events` (o similar) para la persistencia a largo plazo de los eventos. Su schema SQL será un reflejo directo del `SondaEventSchema` de Zod.
2.  **Un Endpoint de Ingesta:** Una API Route en Next.js (`/pages/api/telemetry/ingest.ts`) que recibirá los eventos desde el frontend. Este endpoint validará el payload con `SondaIngestPayloadSchema` antes de realizar una inserción por lotes en la base de datos.

---


