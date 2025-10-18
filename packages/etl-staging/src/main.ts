/**
 * @file main.ts
 * @description Punto de entrada soberano para el aparato etl-staging.
 * Orquesta el proceso completo de Extract, Transform, Load (ETL) para los datos
 * de la Receita Federal en nuestra Base de Datos de Staging.
 */

import { etlConfig } from './app/config.service';

/**
 * @class EtlOrchestrator
 * @description Clase principal que encapsula y dirige el flujo del proceso ETL.
 */
class EtlOrchestrator {
  /**
   * @constructor
   * @description Inicializa el orquestador y muestra la configuración validada.
   */
  constructor() {
    console.log('✅ Configuración del ETL cargada y validada:');
    console.table({
      'URL Base de Datos': '********', // Ocultamos datos sensibles en los logs
      'Directorio de Descargas': etlConfig.DOWNLOAD_DIR,
      'Directorio de Extracción': etlConfig.EXTRACT_DIR,
    });
  }

  /**
   * @public
   * @async
   * @function run
   * @description Ejecuta el proceso ETL completo, paso a paso.
   */
  public async run(): Promise<void> {
    console.log('\n🚀 Iniciando Proceso de ETL Soberano de RAZSMART...');

    try {
      // --- FASE 1: DESCARGA ---
      // TODO: Implementar el servicio de descarga (DownloadService)

      // --- FASE 2: DESCOMPRESIÓN ---
      // TODO: Implementar el servicio de descompresión (ExtractService)

      // --- FASE 3: CARGA EN BASE DE DATOS ---
      // TODO: Implementar el servicio de carga (LoadService)

      console.log('✅ Proceso de ETL completado con éxito.');
    } catch (error) {
      console.error('❌ Error catastrófico durante la orquestación del ETL:', error);
      process.exit(1); // Salir con código de error
    }
  }
}

// --- Ejecución del Proceso ---
const orchestrator = new EtlOrchestrator();
orchestrator.run();
