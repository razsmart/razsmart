// RUTA: libs/tools/src/lib/extract-schema-local.ts
/**
 * @file extract-schema-local.ts
 * @description Script soberano para extraer el schema completo de la base de datos Supabase local.
 */
import { exec } from 'child_process';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { promisify } from 'util';

const execAsync = promisify(exec);
const reportPath = join(process.cwd(), 'reports', 'supabase', 'schema-dump-local.sql');

/**
 * @function getDbContainerId
 * @description Obtiene el ID del contenedor de la base de datos de Supabase.
 * @returns {Promise<string>} El ID del contenedor.
 */
async function getDbContainerId(): Promise<string> {
  try {
    const { stdout } = await execAsync("docker ps -q -f name=supabase_db");
    const containerId = stdout.trim();
    if (!containerId) {
      throw new Error('No se encontró el contenedor de la base de datos de Supabase (supabase_db). ¿Están los servicios iniciados con "supabase start"?');
    }
    return containerId;
  } catch (error: unknown) {
    const message = (error instanceof Error) ? error.message : String(error);
    console.error('❌ [LOCAL] Error al buscar el contenedor de Docker:', message);
    process.exit(1);
  }
}

/**
 * @function extractLocalSchema
 * @description Extrae el schema usando pg_dump y lo guarda en un informe.
 */
async function extractLocalSchema() {
  console.log('🔵 [LOCAL] Extrayendo schema granular de la base de datos Supabase local...');
  const containerId = await getDbContainerId();
  const command = `docker exec ${containerId} pg_dump --schema-only "postgresql://postgres:postgres@127.0.0.1:5432/postgres"`;

  try {
    const { stdout: schemaDump } = await execAsync(command);
    await writeFile(reportPath, schemaDump);
    console.log(`✅ [LOCAL] Schema extraído con éxito. Informe generado en: ${reportPath}`);
  } catch (error: unknown) {
    const stderr = (error as { stderr?: string })?.stderr || '';
    const message = (error instanceof Error) ? error.message : String(error);
    const errorMessage = `❌ [LOCAL] FALLO al extraer el schema.\nError: ${stderr || message}`;
    console.error(errorMessage);
    await writeFile(reportPath, errorMessage);
    process.exit(1);
  }
}

extractLocalSchema();
