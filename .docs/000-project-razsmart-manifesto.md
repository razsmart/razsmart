# 📖 Manifiesto del Proyecto RAZSMART

## 1. Introducción

*   **Propósito del Manifiesto:** Este documento es la **"Constitución"** de RAZSMART. Sirve como la guía definitiva y la "fuente de la verdad" para nuestra visión, principios de ingeniería, arquitectura y stack tecnológico. Todas las decisiones técnicas y de producto futuras deben alinearse con lo aquí expuesto.

*   **Ubicación de la Documentación:** Toda la documentación conceptual, arquitectónica y de convenciones del proyecto, incluido este manifiesto, se creará y mantendrá en formato Markdown (`.md`) dentro del directorio `/.docs` en la raíz del proyecto. Los archivos se nombrarán de forma descriptiva y se organizarán en subcarpetas temáticas si es necesario (ej. `/.docs/architecture/`).

*   **Fuente Principal de Datos:** La estructura de datos se basa en la documentación oficial de la **Receita Federal do Brasil**, principalmente el documento `NOVOLAYOUTDOSDADOSABERTOSDOCNPJ.pdf`, validada contra análisis de implementaciones de referencia y muestras de datos reales.

---

## 2. 📜 Visión y Misión de RAZSMART

### ¿Qué es RAZSMART?

RAZSMART es un **Ecosistema de Inteligencia de Negocios** para el mercado brasileño. Nuestra misión es transformar el vasto océano de datos públicos de empresas (CNPJ) en una fuente de conocimiento estratégico que sea **clara, confiable y accionable**.

### Objetivos Fundamentales

🎯 **Democratizar el Acceso a Datos:** Ofrecer una interfaz amigable, intuitiva y potente para explorar, buscar y segmentar el universo de CNPJs sin fricción.
🧠 **Transformar Datos en Inteligencia:** Proveer herramientas analíticas para revelar patrones de mercado, identificar nichos, analizar la competencia y generar leads altamente cualificados.
🤖 **Enriquecimiento Continuo y Automatizado:** Ser una plataforma viva que, mediante agentes de IA, enriquece los perfiles de empresas con datos públicos de la web (marcas, productos, noticias), proporcionando una visión 360°.
🗺️ **Inteligencia Geoespacial Integrada:** Conectarse nativamente con el dominio **RAZGEO** para superponer la inteligencia de negocios con análisis geoespaciales (distribución, logística, demografía empresarial).
🏗️ **Crear una Plataforma para el Futuro:** Construir un núcleo de servicios robusto sobre el cual se puedan desarrollar soluciones futuras como análisis predictivos y monitoreo de mercado en tiempo real.

---

## 3. 🏛️ Los Cuatro Pilares de RAZSMART

*Todo lo que construimos se sostiene sobre estos cuatro principios inquebrantables.*

### Pilar I: ✅ Integridad y Confiabilidad de los Datos
*(La Verdad como Base)*

1.  **La Fuente es Sagrada:** Cada dato oficial (Receita Federal, IBGE) debe ser rastreable hasta su origen, citando fuente y fecha de actualización.
2.  **Doble Verificación Automatizada:** Implementaremos procesos de validación y "sanity checks" durante el ETL para detectar anomalías antes de que los datos lleguen a producción.
3.  **Inmutabilidad y Versionado:** Los datos crudos originales se almacenarán de forma inmutable. Cada ciclo de actualización generará un nuevo dataset versionado para permitir auditorías.
4.  **El Enriquecimiento es Explícito:** Los datos obtenidos por agentes de IA se almacenarán en campos o tablas separadas y se marcarán claramente como `enriquecidos`.

### Pilar II: 🚀 Escalabilidad y Rendimiento
*(Construir para Crecer)*

1.  **Arquitectura de Microservicios Independientes:** Cada dominio (RAZSMART, RAZGEO) y proceso clave (API, ETL, Agentes IA) se diseñará como un servicio desacoplado, capaz de escalar de forma independiente.
2.  **Procesamiento Asíncrono por Defecto:** Las tareas pesadas (ETL, enriquecimiento IA, reportes) se ejecutarán en segundo plano (background jobs) para no impactar el rendimiento de la aplicación principal.
3.  **La Base de Datos es el Corazón:** La elección de la BBDD debe priorizar el manejo de miles de millones de filas, consultas complejas y búsquedas full-text con baja latencia.
4.  **El Frontend es Ligero:** Usaremos técnicas como SSR (Server-Side Rendering) y ISR (Incremental Static Regeneration) para garantizar una experiencia de usuario fluida, independientemente del volumen de datos.

### Pilar III: 🛠️ Mantenibilidad y Sostenibilidad del Código
*(El Legado del Desarrollador)*

1.  **Código Limpio y Consistente:** Adopción estricta de **Prettier** (formato) y **ESLint** (reglas de código) en todo el monorepo. La consistencia no es negociable.
2.  **Monorepo Organizado:** Seguiremos las mejores prácticas de **NX**:
    -   Aplicaciones en `/packages/apps`.
    -   Lógica compartida en `/packages/libs`, organizada por dominio y tipo (`feature`, `data-access`, `ui`, `util`).
3.  **Todo se Prueba:** Implementaremos una estrategia de testing piramidal: tests unitarios (Jest), tests de integración y tests end-to-end (Cypress/Playwright).
4.  **Documentación como Código:** Toda la documentación vivirá en la carpeta `/.docs` junto al código fuente.

### Pilar IV: 🛡️ Seguridad

1.  **Control de Acceso Riguroso (RBAC):** La API implementará roles y permisos (Role-Based Access Control) desde el día uno para segmentar el acceso a los datos según planes de suscripción.
2.  **Infraestructura Segura:** Comunicaciones encriptadas (HTTPS) y gestión de credenciales a través de secretos de entorno (nunca hardcodeados).

---

## 4. 💻 Stack Tecnológico Propuesto

*Priorizamos soluciones open-source, con un claro camino de escalabilidad freemium y manteniendo la independencia tecnológica.*

| Categoría | Tecnología | ¿Por qué? |
| :--- | :--- | :--- |
| **Workspace** |  монорепо **NX** | Gestión de complejidad, compartición de código, consistencia. |
| **Lenguaje** | **TypeScript** (End-to-End) | Seguridad de tipos, mantenibilidad y calidad de código. |
| **Frontend / API** | **Next.js** | Ideal para SSR/ISR (SEO), API Routes, y ecosistema React. |
| **Backend (ETL)** | **Node.js** App en TypeScript | Independencia total. Se integra con `bullmq` (jobs) y `fast-csv`. |
| **Base de Datos** | **PostgreSQL** | El motor open-source más potente y versátil. Crucial por su extensión **PostGIS** para la futura integración con RAZGEO. | supabase inicial pero pensado a mmigrar a una solucion propia.
| **ORM** | **Prisma** | Seguridad de tipos superior, cliente de BBDD auto-generado, simplifica migraciones. |
| **Búsqueda** | **Fase 1:** Full-Text Search de PostgreSQL<br>**Fase 2:** **Meilisearch** / **Typesense** | **Fase 1:** Potente, gratuito e incluido.<br>**Fase 2:** Alternativas open-source y auto-hospedables a servicios como Algolia. |
| **Despliegue** | **Vercel** (Frontend)<br>**Railway / Render** (Backend & BBDD) | Ecosistemas con planes gratuitos generosos, escalabilidad predecible y que evitan la dependencia de un único gran proveedor cloud al inicio. |

---

Este manifiesto es un documento vivo. Debe ser revisado y actualizado a medida que el proyecto evoluciona, pero sus principios fundamentales deben permanecer como nuestra guía.
