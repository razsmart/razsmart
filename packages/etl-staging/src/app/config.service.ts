/**
 * @file config.service.ts
 * @description Servicio soberano para la gestión de la configuración del aparato etl-staging.
 * Carga y valida las variables de entorno utilizando Zod para garantizar la integridad
 * y seguridad de tipos en la configuración de la aplicación.
 */
import { z } from 'zod';
import * as path from 'path';

// Cargar variables desde .env. Es importante hacerlo al inicio.
import * as dotenv from 'dotenv';
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });


/**
 * @description Schema de Zod para validar las variables de entorno requeridas por el ETL.
 * Esto asegura que la aplicación no se inicie con una configuración inválida.
 */
const EtlConfigSchema = z.object({
  /**
   * URL de conexión a la base de datos de Staging.
   * Debe seguir el formato de Prisma: postgresql://USER:PASSWORD@HOST:PORT/DATABASE
   */
  DATABASE_URL: z.string().url(),

  /**
   * Directorio donde se descargarán los archivos .zip de la Receita Federal.
   */
  DOWNLOAD_DIR: z.string().min(1),

  /**
   * Directorio donde se extraerá el contenido de los archivos .zip.
   */
  EXTRACT_DIR: z.string().min(1),
});

/**
 * @description Tipo inferido para la configuración del ETL.
 */
export type EtlConfig = z.infer<typeof EtlConfigSchema>;

/**
 * Función para crear y validar el objeto de configuración.
 * @returns {EtlConfig} Un objeto de configuración validado y con seguridad de tipos.
 * @throws {Error} Si alguna variable de entorno requerida falta o es inválida.
 */
const createEtlConfig = (): EtlConfig => {
  const result = EtlConfigSchema.safeParse(process.env);

  if (!result.success) {
    console.error(
      '❌ Configuración inválida. Faltan variables de entorno requeridas:',
      result.error.flatten().fieldErrors
    );
    // Detener la ejecución si la configuración es inválida es un pilar de resiliencia.
    process.exit(1);
  }

  return result.data;
};

/**
 * @description Instancia singleton de la configuración soberana del ETL.
 * Este es el objeto que el resto de la aplicación importará para acceder a la configuración.
 */
export const etlConfig = createEtlConfig();
