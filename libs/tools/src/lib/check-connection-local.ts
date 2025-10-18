// RUTA: libs/tools/src/lib/check-connection-local.ts
/**
 * @file check-connection-local.ts
 * @description Script soberano para verificar la conectividad con la base de datos Supabase local.
 */
import { PrismaClient } from '@prisma/client';
import { writeFile } from 'fs/promises';
import { join } from 'path';

const prisma = new PrismaClient();
const reportPath = join(process.cwd(), 'reports', 'supabase', 'connection-status-local.txt');

/**
 * @function checkLocalConnection
 * @description Intenta conectar con la BD local y genera un informe de estado.
 */
async function checkLocalConnection() {
  console.log('🔵 [LOCAL] Intentando conectar con la base de datos Supabase local...');
  try {
    await prisma.$connect();
    const successMessage = `✅ [LOCAL] Conexión establecida con éxito a las: ${new Date().toISOString()}`;
    console.log(successMessage);
    await writeFile(reportPath, successMessage);
  } catch (error: unknown) {
    let errorMessage = '❌ [LOCAL] FALLO al conectar con la base de datos Supabase local.\n';
    if (error instanceof Error) {
      errorMessage += `Error: ${error.message}`;
    } else {
      errorMessage += `Error: ${String(error)}`;
    }
    console.error(errorMessage);
    await writeFile(reportPath, errorMessage);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

checkLocalConnection();
