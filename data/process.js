// Importamos los módulos necesarios de Node.js
const fs = require('fs');
const path = require('path');
const readline = require('readline');

// --- CONFIGURACIÓN ---
// Usamos los nombres de carpeta que ya tienes.
const SOURCE_DIR = path.join(__dirname, 'source-csvs');
const DEST_DIR = path.join(__dirname, 'sample-csvs');
const LINE_LIMIT = 101; // 1 línea de cabecera + 100 líneas de datos
// --- FIN DE LA CONFIGURACIÓN ---

/**
 * Función principal que orquesta todo el proceso.
 * Es 'async' para poder usar 'await' y esperar a que las tareas terminen.
 */
async function run() {
    console.log('--- Iniciando el script de creación de muestras CSV ---');

    // 1. Verificamos si la carpeta de origen existe.
    if (!fs.existsSync(SOURCE_DIR)) {
        console.error(`[ERROR] La carpeta de origen no existe: ${SOURCE_DIR}`);
        return;
    }

    // 2. Nos aseguramos de que la carpeta de destino exista. Si no, la creamos.
    if (!fs.existsSync(DEST_DIR)) {
        console.log(`[INFO] La carpeta de destino no existe. Creando: ${DEST_DIR}`);
        fs.mkdirSync(DEST_DIR, { recursive: true });
    }

    // 3. Buscamos TODOS los archivos .csv de forma recursiva.
    console.log(`Buscando archivos .csv en: ${SOURCE_DIR}`);
    const csvFiles = findAllCsvFiles(SOURCE_DIR);

    if (csvFiles.length === 0) {
        console.warn('[ADVERTENCIA] No se encontraron archivos .csv en la carpeta de origen.');
        return;
    }

    console.log(`Se encontraron ${csvFiles.length} archivos para procesar.`);
    console.log('------------------------------------------------------');

    // 4. Procesamos cada archivo encontrado, uno por uno.
    for (const sourcePath of csvFiles) {
        await processFile(sourcePath);
    }

    console.log('------------------------------------------------------');
    console.log('--- Proceso completado exitosamente. ---');
}

/**
 * Busca recursivamente todos los archivos .csv dentro de un directorio.
 * @param {string} dir - La ruta del directorio donde empezar a buscar.
 * @returns {string[]} - Un array con las rutas completas de los archivos encontrados.
 */
function findAllCsvFiles(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
            // Si es un directorio, llamamos a la función de nuevo para buscar dentro.
            results = results.concat(findAllCsvFiles(filePath));
        } else if (path.extname(filePath).toLowerCase() === '.csv') {
            // Si es un archivo .csv, lo añadimos a la lista.
            results.push(filePath);
        }
    });
    return results;
}

/**
 * Procesa un único archivo CSV: lee las primeras líneas y las escribe en el destino.
 * @param {string} sourcePath - La ruta completa del archivo de origen.
 */
function processFile(sourcePath) {
    return new Promise((resolve, reject) => {
        console.log(`[PROCESANDO] Archivo: ${sourcePath}`);

        // Calculamos la ruta de destino, replicando la estructura de carpetas.
        const relativePath = path.relative(SOURCE_DIR, sourcePath);
        const destPath = path.join(DEST_DIR, relativePath);

        // Nos aseguramos de que el subdirectorio de destino exista.
        const destSubDir = path.dirname(destPath);
        if (!fs.existsSync(destSubDir)) {
            console.log(`  -> Creando estructura: ${destSubDir}`);
            fs.mkdirSync(destSubDir, { recursive: true });
        }

        // Usamos streams para no cargar archivos gigantes en memoria.
        const readStream = fs.createReadStream(sourcePath);
        const writeStream = fs.createWriteStream(destPath);
        const rl = readline.createInterface({ input: readStream });

        let lineCount = 0;

        // Leemos el archivo línea por línea.
        rl.on('line', (line) => {
            lineCount++;
            if (lineCount <= LINE_LIMIT) {
                writeStream.write(line + '\n');
            } else {
                // Una vez alcanzado el límite, paramos de leer.
                rl.close();
            }
        });

        // Cuando la lectura termina (sea por llegar al final o por pararla).
        rl.on('close', () => {
            console.log(`  -> Muestra generada en: ${destPath}`);
            writeStream.end();
            resolve(); // Marcamos la promesa como resuelta.
        });

        readStream.on('error', (err) => reject(err));
    });
}

// Ejecutamos la función principal.
run();
