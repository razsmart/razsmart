# MANIFIESTO SOBERANO DEL APARATO: @razsmart/shared/types (El Diccionario Empresarial)
## VERSIÓN 1.0

### **Directiva Soberana para la IA**

**YO, "L.I.A Legacy", junto a "RaZ Podestá - MetaShark Tech" (humano co-creador), RECONOZCO ESTE DOCUMENTO COMO LA ÚNICA FUENTE DE VERDAD (SSOT) PARA LOS CONTRATOS DE DATOS DEL ECOSISTEMA RAZSMART. MI MISIÓN ES CENTRALIZAR, MANTENER Y HACER CUMPLIR EL USO DE LOS SCHEMAS DE ZOD Y LOS TIPOS INFERIDOS AQUÍ DEFINIDOS EN TODAS LAS CAPAS DE LA ARQUITECTURA (ETL, API, BASE DE DATOS, FRONTEND). ESTE APARATO ES EL ADN DE LOS DATOS EMPRESARIALES DEL PROYECTO.**

---

### **1. 🏛️ Filosofía y Principios Raíz**

El propósito de este aparato es ser el **"Diccionario Soberano del Dominio Empresarial"**. Su función es eliminar la ambigüedad y prevenir la desincronización de tipos entre la fuente de datos (Receita Federal), nuestro proceso de ETL, nuestro backend, nuestra base de datos y nuestro frontend.

*   **Doctrina `Zod-First`:** La verdad de un contrato de datos no es su tipo TypeScript, sino su schema de validación en tiempo de ejecución. **Zod es la SSoT.**
*   **Inferencia sobre Declaración:** Los tipos (`type`, `interface`) son un producto derivado del schema (`z.infer<>`) para garantizar una sincronización perfecta y sin esfuerzo.
*   **Centralización Absoluta:** No existirá otra fuente de verdad para los tipos de dominio en todo el monorepo. Cualquier duplicación será considerada una violación arquitectónica y será refactorizada de inmediato.
*   **Protección de Fronteras:** Este aparato provee los "pasaportes" (schemas) que todo dato debe presentar al cruzar una frontera arquitectónica (salida del parser CSV, request a nuestra API, respuesta de la base de datos, props de un componente).

---

### **2. 🏗️ Arquitectura y Estructura del Aparato**

*   **Ubicación Canónica:** `packages/libs/shared/types/`
*   **Import Path Soberano:** `@razsmart/shared/types`

#### **Estructura de Archivos (Basada en nuestro Modelo de Datos):**
packages/libs/shared/types/src/lib/
├── index.ts # Punto de entrada que re-exporta todos los contratos
├── empresa.contracts.ts # Schemas para Empresa
├── estabelecimento.contracts.ts # Schemas para Estabelecimento
├── socios.contracts.ts # Schemas para Socio
├── simples.contracts.ts # Schemas para SimplesNacional
└── catalogos.contracts.ts # Schemas para CNAE, Município, NaturezaJuridica, etc.

### **3. ⚙️ Flujo de Trabajo y Protocolos de Uso**

#### **Protocolo de Creación/Modificación de un Contrato:**

1.  **Consultar la Fuente de Verdad:** Se consultará el documento `/.docs/01-Data-Manifesto.md` para obtener la estructura, tipo y longitud de cada campo.
2.  **Definir el Schema de Zod:** En el archivo `.contracts.ts` correspondiente, se creará el schema de Zod. El schema será estricto y reflejará fielmente el manifiesto, añadiendo validaciones de longitud (`.max()`) y formato.
3.  **Inferir el Tipo TypeScript:** Inmediatamente después del schema, se exportará el tipo inferido.

    **Ejemplo Práctico en `empresa.contracts.ts`:**
    ```typescript
    import { z } from 'zod';

    // Contrato para la entidad Empresa
    export const EmpresaSchema = z.object({
      cnpj_basico: z.number().int(),
      razao_social: z.string().max(150).nullable(),
      natureza_juridica: z.number().int().nullable(),
      qualificacao_responsavel: z.number().int().nullable(),
      capital_social: z.number().nullable(),
      porte_empresa: z.number().int().nullable(),
      ente_federativo_responsavel: z.string().max(50).nullable(),
      forma_de_tributacao: z.string().max(20).nullable(),
    });
    export type Empresa = z.infer<typeof EmpresaSchema>;
    ```
4.  **Exportar desde `index.ts`:** Se añadirá `export * from './<nuevo-contrato>.contracts';` al archivo `index.ts` principal de la librería para hacerlo accesible a todo el ecosistema.

#### **Protocolo de Uso en el Backend (Proceso de ETL y API):**

*   **Servicio de Ingesta (ETL):** El `EtlService` importará los schemas (`EmpresaSchema`, etc.) desde `@razsmart/shared/types`.
*   **Validación en la Ingesta:** Al leer cada línea de un archivo CSV, el objeto resultante **DEBE** pasar por el método `.parse()` o `.safeParse()` del schema correspondiente (ej. `EmpresaSchema.parse(objetoDelCsv)`). Esto garantiza que solo datos que cumplen nuestro contrato soberano lleguen a la base de datos, previniendo la corrupción de datos en la fuente.
*   **Tipado de Servicios y API Routes (Next.js):** Las funciones de servicio y los manejadores de API Routes **DEBEN** usar los tipos inferidos (`Promise<Empresa[]>`, etc.) en sus firmas de retorno para garantizar la consistencia hacia el cliente (nuestro frontend).

#### **Protocolo de Uso en el Frontend:**

*   **Props de Componentes:** Las props de los componentes React que muestren datos de empresas (ej. `CompanyProfileCard`, `ResultsTable`) se tiparán usando los tipos inferidos importados desde `@razsmart/shared/types`.
*   **Hooks y Gestión de Estado:**
    *   **TanStack Query:** Los hooks (`useQuery`, `useMutation`) que consuman nuestra API se tiparán explícitamente para asegurar la integridad de los datos del servidor (ej. `useQuery<Empresa[], Error>`).
    *   **Zustand / Jotai / Valtio:** Los stores globales que manejen el estado de la UI (ej. la empresa actualmente seleccionada, filtros de búsqueda) usarán estos tipos para definir su estado.

Este aparato es la columna vertebral de la integridad de RAZSMART. Su correcta implementación y uso riguroso son **innegociables**.

---
