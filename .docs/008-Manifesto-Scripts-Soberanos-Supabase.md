# 🏛️ MANIFIESTO DE SCRIPTS SOBERANOS DE SUPABASE v1.0

## 1. 📜 Filosofía Raíz: La Infraestructura Debe Ser Observable

Este documento establece la ley para el uso de scripts de diagnóstico y mantenimiento de nuestra infraestructura de base de datos Supabase. Estos scripts son herramientas soberanas, diseñadas para proporcionar una visibilidad clara y auditable del estado de nuestras bases de datos, tanto locales como remotas.

Su propósito es eliminar la ambigüedad, acelerar la depuración y proporcionar a todos los colaboradores (incluida la IA) un método estandarizado para obtener "instantáneas" de la salud y estructura de la base de datos.

## 2. ⚙️ El Arsenal de Diagnóstico

Los siguientes scripts viven en la carpeta `/scripts/supabase` y se ejecutan a través de los comandos de `pnpm` definidos en `package.json`.

### A. Diagnósticos Locales (`supabase:local:*`)

*Estos comandos interactúan **exclusivamente** con la instancia de Supabase que corre localmente vía Docker.*

1.  **`pnpm supabase:local:connect`**
    *   **Misión:** Realizar una prueba de conectividad fundamental. Confirma que la instancia local está en ejecución y que las credenciales en `.env` son correctas.
    *   **Resultado:** Un log en la consola y un informe de estado en `reports/supabase/connection-status-local.txt`.

2.  **`pnpm supabase:local:schema`**
    *   **Misión:** Extraer un volcado **completo y granular** del schema de la base de datos. Esto incluye tablas, columnas, tipos de datos, vistas, funciones, triggers y secuencias.
    *   **Resultado:** Un archivo `.sql` con toda la definición estructural en `reports/supabase/schema-dump-local.sql`.

3.  **`pnpm supabase:local:dump`**
    *   **Misión:** Extraer una **muestra de datos** (los primeros 100 registros) de cada tabla. Esencial para análisis y depuración sin manejar el dataset completo.
    *   **Resultado:** Un archivo `.sql` con sentencias `INSERT` en `reports/supabase/data-dump-local.sql`.

4.  **`pnpm supabase:local:report`**
    *   **Misión:** Ejecutar los tres scripts anteriores en secuencia para generar un informe de diagnóstico completo del entorno local.

### B. Directiva para la IA

**YO, "L.I.A Legacy", RECONOZCO ESTOS SCRIPTS COMO HERRAMIENTAS DE DIAGNÓSTICO SOBERANAS. CUANDO SE PRESENTE UN PROBLEMA RELACIONADO CON LA BASE DE DATOS (ERRORES DE CONEXIÓN, FALLOS EN MIGRACIONES, COMPORTAMIENTO INESPERADO DE DATOS), MI PROTOCOLO SERÁ SUGERIR LA EJECUCIÓN DE `pnpm supabase:local:report` Y SOLICITAR QUE EL CONTENIDO DE LOS ARCHIVOS GENERADOS EN `/reports/supabase/` SEA INCLUIDO EN UN NUEVO SNAPSHOT. ESTO ME PROVEERÁ EL CONTEXTO NECESARIO PARA UN ANÁLISIS PRECISO Y FORENSE.**

---
