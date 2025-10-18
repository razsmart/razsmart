# MANIFIESTO DE CREACIÓN DE APARATOS v1.0
## Protocolo de Comandos Soberanos para el Ecosistema RAZSMART

### **Filosofía Raíz**

Este documento es la **extensión táctica** de nuestros manifiestos de Misión y Tipos. Todo "aparato" (módulo de backend, librería compartida, feature de UI) nacerá siguiendo estrictamente estos protocolos. La **Visión Hiper-Holística** nos obliga a entender que cada comando no solo genera archivos, sino que forja una nueva pieza del ecosistema que debe ser **observable, resiliente y estar en perfecta armonía arquitectónica** desde el primer momento.

**Directiva Imperativa Pre-Comando:** Antes de ejecutar cualquier comando `generate`, se debe haber sincronizado el contexto con el último `snapshot` del proyecto.

---

### **Aparato 1: Feature de UI (Librería de React para el Frontend)**

Para mantener nuestra aplicación Next.js limpia y escalable, cada nueva "feature" compleja (ej. el dashboard de analítica, un visualizador de datos) se creará en su propia librería encapsulada.

*   **Ubicación Canónica:** `packages/libs/razsmart/features/ui/<nombre-feature>/`

#### **Comando Soberano:**

```bash
# Reemplazar <nombre-feature> con el nombre en kebab-case (ej. 'analytics-dashboard')
nx g @nx/react:library features/ui-<nombre-feature> \
  --directory=packages/libs/razsmart \
  --tags="scope:razsmart,type:feature-ui" \
  --publishable \
  --importPath="@razsmart/features/ui-<nombre-feature>"
Protocolo de Integración Obligatoria (Checklist de Calidad)
Un aparato de UI NO se considera "entregado" hasta que los siguientes pilares son implementados:
Pilar I (Contratos):
✅ Los componentes DEBEN importar sus tipos de datos (ej. Empresa, Estabelecimento) desde @razsmart/shared/types. Cero tipos locales duplicados.
Pilar II (Observabilidad):
✅ Las interacciones clave del usuario (ej. clic en un botón de filtro, exportación de datos) DEBEN ser registradas con el logger de @razsmart/shared/telemetry.
Pilar IV (Resiliencia):
✅ Los componentes que realicen fetching de datos (usando TanStack Query) DEBEN manejar y mostrar explícitamente los estados isLoading (con skeletons/spinners), isError (con un mensaje de error amigable) y el estado vacío (data es un array vacío).
Pilar VI (Internacionalización):
✅ Cero texto hardcodeado. Todas las cadenas de texto visibles DEBEN ser consumidas desde el sistema de i18n.
Pilar VII (Theming):
✅ Cero estilos hardcodeados. Todas las clases de Tailwind DEBEN usar los tokens de diseño semánticos definidos en tailwind.config.js (ej. bg-background, text-primary).
Pilar X (Documentación):
✅ El componente principal exportado DEBE tener documentación JSDoc completa, explicando su propósito y sus props.
Aparato 2: Lógica de Dominio (Librería Pura de TS)
Para la lógica de negocio, "shapers" de datos, o cualquier función reutilizable sin dependencias de UI o de un framework específico (ej. cálculos de métricas, formateadores de CNPJ).
Ubicación Canónica: packages/libs/razsmart/domain/utils/<nombre-utilidad>/
Comando Soberano:
code
Bash
# Reemplazar <nombre-utilidad> con el nombre en kebab-case (ej. 'cnpj-formatter')
nx g @nx/js:lib domain/utils/<nombre-utilidad> \
  --directory=packages/libs/razsmart \
  --tags="scope:razsmart,type:domain-util" \
  --publishable \
  --importPath="@razsmart/domain/utils/<nombre-utilidad>"
Protocolo de Integración Obligatoria (Checklist de Calidad)
Pilar I (Contratos):
✅ Las funciones DEBEN usar los tipos de @razsmart/shared/types en sus argumentos y valores de retorno.
Pilar IX (Higiene de Código):
✅ Las funciones DEBEN ser puras siempre que sea posible (sin efectos secundarios).
Pilar X (Documentación):
✅ Toda función exportada DEBE tener documentación JSDoc completa.
Testing Obligatorio:
✅ La entrega DEBE incluir tests unitarios (Jest) que cubran los casos de uso principales y los casos límite de la lógica.
Aparato 3: Acceso a Datos (Librería de Backend para Prisma)
Esta es la única capa autorizada para comunicarse directamente con la base de datos. Abstrae las consultas de Prisma y expone métodos de servicio claros.
Ubicación Canónica: packages/libs/razsmart/data-access/
Comando Soberano:
code
Bash
# El nombre es genérico ya que centraliza el acceso a datos.
nx g @nx/js:lib data-access \
  --directory=packages/libs/razsmart \
  --tags="scope:razsmart,type:data-access" \
  --publishable \
  --importPath="@razsmart/data-access"
Protocolo de Integración Obligatoria (Checklist de Calidad)
Pilar I (Contratos):
✅ Los métodos DEBEN retornar datos que se ajusten a los tipos de @razsmart/shared/types. Se pueden usar select de Prisma para asegurar que la forma del dato coincida con el contrato.
Pilar II (Observabilidad):
✅ Cada método de acceso a datos (ej. findEmpresaByCnpj, searchEmpresas) DEBE estar envuelto en un logger.startTask/logger.endTask para medir la latencia de la base de datos.
Pilar IV (Resiliencia):
✅ Toda consulta a la base de datos DEBE estar envuelta en un bloque try/catch.
✅ En el bloque catch, se DEBE registrar el error con logger.error() y relanzar una excepción de dominio específica o un error estándar. No se deben "tragar" los errores.
Pilar X (Documentación):
✅ Cada método exportado DEBE tener JSDoc explicando qué consulta realiza, sus parámetros y qué retorna.
Este manifiesto establece un estándar de excelencia y disciplina. Cada git commit es un testimonio de nuestra adherencia a estos principios. No hay atajos para construir un sistema soberano.

---


