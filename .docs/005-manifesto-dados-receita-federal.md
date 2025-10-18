# Manifiesto de Datos: Dados Abertos CNPJ

Archivo base metadatos:NOVOLAYOUTDOSDADOSABERTOSDOCNPJ-dez2021.pdf
url: https://www.gov.br/receitafederal/dados/cnpj-metadados.pdf/view

## 1. Introducción

*   **Propósito del Manifiesto:** Este documento sirve como la guía definitiva y la "fuente de la verdad" para la estructura de los datos públicos del Cadastro Nacional da Pessoa Jurídica (CNPJ), proporcionados por la Receita Federal do Brasil. Su objetivo es detallar los archivos, tablas, campos, tipos de datos, longitudes y relaciones para ser utilizado como base en el desarrollo del dominio de datos del proyecto RAZSMART.

*   **Fuente Principal:** La información se basa en el documento oficial `NOVOLAYOUTDOSDADOSABERTOSDOCNPJ.pdf` de la Receita Federal, contrastada y validada con el análisis de proyectos de ETL de referencia y archivos de muestra.

*   **Interpretación:** Cada sección representa una tabla en la base de datos de destino. Para cada campo, se especifica el nombre, el tipo de dato, la longitud máxima esperada (para campos de texto) y una descripción de su contenido o relación. El formato de origen es CSV delimitado por punto y coma (`;`).

## 2. Tablas de Hechos (Datos Principales)

Estas tablas contienen la información principal y voluminosa de las empresas.

### 2.1. Empresas (`empresa`)
-   **Archivo(s) Origen:** `EMPRES*.csv`
-   **Descripción:** Contiene la información general de la persona jurídica (matriz).

| Campo | Tipo de Dato | Longitud Máxima | Descripción |
| :--- | :--- | :--- | :--- |
| `cnpj_basico` | ENTERO | 8 | 8 primeros dígitos del CNPJ. **Clave de Relación Principal**. |
| `razao_social` | CADENA DE TEXTO | 150 | Nombre empresarial de la persona jurídica. |
| `natureza_juridica` | ENTERO | 4 | Código de la Naturaleza Jurídica. *Relaciona con `natju.codigo`*. |
| `qualificacao_responsavel` | ENTERO | 2 | Código de la cualificación de la persona física responsable. |
| `capital_social` | DECIMAL | 14,2 | Capital social de la empresa. |
| `porte_empresa` | ENTERO | 2 | Código del porte de la empresa (01, 03, 05). |
| `ente_federativo_responsavel` | CADENA DE TEXTO | 50 | Ente Federativo Responsable (para órganos públicos). |
| `forma_de_tributacao` | CADENA DE TEXTO | 20 | **(Campo Añadido)** Régimen tributario (ej. "LUCRO REAL"). |

### 2.2. Establecimientos (`estabelecimento`)
-   **Archivo(s) Origen:** `ESTABELE*.csv`
-   **Descripción:** Información detallada de cada unidad (matriz y filiales).

| Campo | Tipo de Dato | Longitud Máxima | Descripción |
| :--- | :--- | :--- | :--- |
| `cnpj_basico` | ENTERO | 8 | 8 primeros dígitos del CNPJ. *Relaciona con `empresa.cnpj_basico`*. |
| `cnpj_ordem` | CADENA DE TEXTO | 4 | Del 9º al 12º dígito del CNPJ (identificador de filial). |
| `cnpj_dv` | CADENA DE TEXTO | 2 | Los 2 últimos dígitos del CNPJ (dígito verificador). |
| `identificador_matriz_filial`| ENTERO | 1 | 1 para Matriz, 2 para Filial. |
| `nome_fantasia` | CADENA DE TEXTO | 55 | Nombre de fantasía del establecimiento. |
| `situacao_cadastral` | ENTERO | 2 | Código de la situación catastral (01, 02, 03, 04, 08). |
| `data_situacao_cadastral` | FECHA | 8 | Fecha del evento de la situación catastral (YYYYMMDD). |
| `motivo_situacao_cadastral` | ENTERO | 2 | Código del motivo. *Relaciona con `moti.codigo`*. |
| `nome_cidade_exterior` | CADENA DE TEXTO | 55 | Nombre de la ciudad para establecimientos en el exterior. |
| `pais` | ENTERO | 3 | Código del país. *Relaciona con `pais.codigo`*. |
| `data_inicio_atividade` | FECHA | 8 | Fecha de inicio de las actividades (YYYYMMDD). |
| `cnae_fiscal_principal` | ENTERO | 7 | Código de la actividad económica principal. *Relaciona con `cnae.codigo`*. |
| `cnae_fiscal_secundaria` | CADENA DE TEXTO | - | Lista de códigos CNAE secundarios, separados por comas. |
| `tipo_logradouro` | CADENA DE TEXTO | 20 | Tipo de vía (ej. RUA, AVENIDA). |
| `logradouro` | CADENA DE TEXTO | 60 | Nombre de la vía. |
| `numero` | CADENA DE TEXTO | 6 | Número del establecimiento. |
| `complemento` | CADENA DE TEXTO | 156 | Información adicional de la dirección. |
| `bairro` | CADENA DE TEXTO | 50 | Barrio donde se localiza el establecimiento. |
| `cep` | CADENA DE TEXTO | 8 | Código de Enderezamiento Postal. |
| `uf` | CADENA DE TEXTO | 2 | Sigla de la Unidad de la Federación. |
| `municipio` | ENTERO | 4 | Código del municipio. *Relaciona con `munic.codigo`*. |
| `ddd_1` | CADENA DE TEXTO | 4 | DDD del primer teléfono. |
| `telefone_1` | CADENA DE TEXTO | 8 | Número del primer teléfono. |
| `ddd_2` | CADENA DE TEXTO | 4 | DDD del segundo teléfono. |
| `telefone_2` | CADENA DE TEXTO | 8 | Número del segundo teléfono. |
| `ddd_fax` | CADENA DE TEXTO | 4 | DDD del fax. |
| `fax` | CADENA DE TEXTO | 8 | Número del fax. |
| `correio_eletronico` | CADENA DE TEXTO | 115 | Email del contribuyente. |
| `situacao_especial` | CADENA DE TEXTO | 23 | Situación especial de la empresa. |
| `data_situacao_especial` | FECHA | 8 | Fecha en que la empresa entró en situación especial (YYYYMMDD). |

### 2.3. Socios (`socios`)
-   **Archivo(s) Origen:** `SOCIO*.csv`
-   **Descripción:** Cuadro societario de cada empresa.

| Campo | Tipo de Dato | Longitud Máxima | Descripción |
| :--- | :--- | :--- | :--- |
| `cnpj_basico` | ENTERO | 8 | 8 primeros dígitos del CNPJ. *Relaciona con `empresa.cnpj_basico`*. |
| `identificador_socio` | ENTERO | 1 | 1=PJ, 2=PF, 3=Extranjero. |
| `nome_socio_razao_social`| CADENA DE TEXTO | 150 | Nombre del socio (PF) o Razón Social (PJ). |
| `cpf_cnpj_socio` | CADENA DE TEXTO | 14 | Identificador del socio (parcialmente oculto). |
| `qualificacao_socio` | ENTERO | 2 | Código de la cualificación. *Relaciona con `quals.codigo`*. |
| `data_entrada_sociedade` | FECHA | 8 | Fecha de ingreso a la sociedad (YYYYMMDD). |
| `pais` | ENTERO | 3 | Código del país del socio extranjero. *Relaciona con `pais.codigo`*. |
| `representante_legal` | CADENA DE TEXTO | 11 | CPF del representante legal (parcialmente oculto). |
| `nome_do_representante` | CADENA DE TEXTO | 60 | Nombre del representante. |
| `qualificacao_representante_legal` | ENTERO | 2 | Código de la cualificación del representante. *Relaciona con `quals.codigo`*. |
| `faixa_etaria` | ENTERO | 1 | Rango de edad del socio (1 a 9). |

### 2.4. Simples Nacional (`simples`)
-   **Archivo(s) Origen:** `SIMPLES*.csv`
-   **Descripción:** Información sobre la adhesión al Simples Nacional y MEI.

| Campo | Tipo de Dato | Longitud Máxima | Descripción |
| :--- | :--- | :--- | :--- |
| `cnpj_basico` | ENTERO | 8 | 8 primeros dígitos del CNPJ. *Relaciona con `empresa.cnpj_basico`*. |
| `opcao_pelo_simples` | CADENA DE TEXTO | 1 | S=Sí, N=No, En Blanco=Otros. |
| `data_opcao_simples` | FECHA | 8 | Fecha de opción por el Simples (YYYYMMDD). |
| `data_exclusao_simples` | FECHA | 8 | Fecha de exclusión del Simples (YYYYMMDD). |
| `opcao_mei` | CADENA DE TEXTO | 1 | S=Sí, N=No, En Blanco=Otros. |
| `data_opcao_mei` | FECHA | 8 | Fecha de opción por el MEI (YYYYMMDD). |
| `data_exclusao_mei` | FECHA | 8 | Fecha de exclusión del MEI (YYYYMMDD). |

## 3. Integración de Datos Adicionales

### 3.1. Forma de Tributação
-   **Archivos Origen:** `Lucro Real.csv`, `Lucro Presumido 2023.csv`, `Imunes_e_Isentas.csv`.
-   **Estrategia de Integración:** Esta información representa un atributo del CNPJ. Para evitar redundancia, se integrará directamente en la tabla `empresa` a través de un nuevo campo.
-   **Campo Adicional en la Tabla `empresa`:**
    -   `forma_de_tributacao` (CADENA DE TEXTO, Longitud Máxima: 20) - Almacenará el régimen tributario (ej. "LUCRO REAL", "LUCRO PRESUMIDO", "ISENTA DO IRPJ").

## 4. Tablas de Dimensiones (Catálogos)

Estas son tablas de consulta que dan significado a los códigos numéricos.

| Tabla | Archivo Origen | Campo `codigo` | Campo `descricao` |
| :--- | :--- | :--- | :--- |
| **`cnae`** | `CNAECSV.zip` | ENTERO (7) | CADENA DE TEXTO (150) |
| **`moti`** | `MOTICSV.zip` | ENTERO (2) | CADENA DE TEXTO (100) |
| **`munic`** | `MUNICCSV.zip` | ENTERO (4) | CADENA DE TEXTO (50) |
| **`natju`** | `NATJUCSV.zip`| ENTERO (4) | CADENA DE TEXTO (100) |
| **`pais`** | `PAISCSV.zip` | ENTERO (3) | CADENA DE TEXTO (50) |
| **`quals`** | `QUALSCSV.zip`| ENTERO (2) | CADENA DE TEXTO (100) |

## 5. Resumen de Relaciones

-   **Clave Central:** El campo `cnpj_basico` es el pilar que permite unir las 4 tablas de hechos.
    -   `empresa` ↔ `estabelecimento`
    -   `empresa` ↔ `socios`
    -   `empresa` ↔ `simples`
-   **Enriquecimiento de Datos:** Los códigos en las tablas de hechos se traducen a texto usando las tablas de dimensiones.
    -   `empresa.natureza_juridica` → `natju.codigo`
    -   `estabelecimento.motivo_situacao_cadastral` → `moti.codigo`
    -   `estabelecimento.pais` → `pais.codigo`
    -   `estabelecimento.cnae_fiscal_principal` → `cnae.codigo`
    -   `estabelecimento.municipio` → `munic.codigo`
    -   `socios.qualificacao_socio` → `quals.codigo`

    ---
