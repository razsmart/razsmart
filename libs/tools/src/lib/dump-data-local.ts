// RUTA: libs/tools/src/lib/dump-data-local.ts
/**
 * @file dump-data-local.ts
 * @description Script soberano para extraer una muestra de datos de la base de datos Supabase local.
 */
import { Prisma, PrismaClient } from '@prisma/client';
import { writeFile } from 'fs/promises';
import { join } from 'path';

const prisma = new PrismaClient();
const reportPath = join(process.cwd(), 'reports', 'supabase', 'data-dump-local.sql');
const SAMPLE_SIZE = 100;

/**
 * @function escapeSql
 * @description Escapa valores para que sean seguros en una sentencia SQL INSERT.
 * @param val El valor a escapar.
 */
const escapeSql = (val: unknown): string => {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  return `'${String(val).replace(/'/g, "''")}'`;
};

/**
 * @function dumpLocalSampleData
 * @description Extrae 100 registros de cada tabla y genera un informe .sql.
 */
async function dumpLocalSampleData() {
  console.log(`🔵 [LOCAL] Extrayendo una muestra de ${SAMPLE_SIZE} registros por tabla...`);
  let dumpContent = `-- Muestra de datos de la base de datos local de Supabase\n`;
  dumpContent += `-- Generado a las: ${new Date().toISOString()}\n\n`;

  try {
    const modelNames = Object.values(Prisma.ModelName);

    for (const modelName of modelNames) {
      console.log(`  -> Procesando tabla: ${modelName}`);
      const key = modelName.charAt(0).toLowerCase() + modelName.slice(1);

      // JUSTIFICACIÓN: Se usa 'any' para el acceso dinámico a los modelos de Prisma.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const dbSet = (prisma as any)[key];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const records: any[] = await dbSet.findMany({ take: SAMPLE_SIZE });

      if (records.length > 0) {
        const columns = Object.keys(records[0]).map(col => `"${col}"`).join(', ');
        dumpContent += `-- Datos de la tabla: "${modelName}"\n`;
        for (const record of records) {
          const values = Object.values(record).map(escapeSql).join(', ');
          dumpContent += `INSERT INTO "${modelName}" (${columns}) VALUES (${values});\n`;
        }
        dumpContent += `\n`;
      }
    }
    await writeFile(reportPath, dumpContent);
    console.log(`✅ [LOCAL] Muestra de datos extraída. Informe generado en: ${reportPath}`);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    const errorMessage = `❌ [LOCAL] FALLO al extraer la muestra de datos.\nError: ${message}`;
    console.error(errorMessage);
    await writeFile(reportPath, errorMessage);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

dumpLocalSampleData();
