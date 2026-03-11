//import fs from "fs";
import fs from "node:fs/promises";

const filePath = "./mi_archivo.txt";
async function manejarArchivos() {
  try {
    // 1. ESCRIBIR (Si no existe, lo crea. Si existe, lo sobrescribe)
    await fs.writeFile(filePath, "¡Hola desde Node.js!");
    console.log("✅ Archivo creado.");

    // 2. AGREGAR CONTENIDO (Sin borrar lo anterior)
    await fs.appendFile(filePath, "\nEsta es una nueva línea.");
    console.log("📝 Contenido agregado.");

    // 3. LEER
    const contenido = await fs.readFile(filePath, "utf-8");
    console.log("📖 Contenido del archivo:\n", contenido);

    // 4. RENOMBRAR
    await fs.rename(filePath, "./archivo_final.txt");
    console.log("🔄 Archivo renombrado.");

    // 5. ELIMINAR
    // await fs.unlink('./archivo_final.txt');
    // console.log('🗑️ Archivo borrado.');
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}
manejarArchivos();

async function inicializarProyecto() {
  try {
    // Crea la carpeta y subcarpetas si no existen
    await fs.mkdir("mi_app/logs/errores", { recursive: true });
    console.log("✅ Estructura de carpetas creada.");
  } catch (err) {
    console.error("❌ Error al crear carpeta:", err.message);
  }
}

async function listarArchivos() {
  try {
    const archivos = await fs.readdir("./mi_app");
    console.log("Contenido de la carpeta:", archivos);
    // Resultado: ["logs", "config.json", "index.js"]
  } catch (err) {
    console.error("No se pudo leer la carpeta");
  }
}

async function obtenerInfo(ruta) {
  try {
    const stats = await fs.stat(ruta);

    console.log(`¿Es carpeta?: ${stats.isDirectory()}`);
    console.log(`Tamaño: ${stats.size} bytes`);
    console.log(`Última modificación: ${stats.mtime}`);
  } catch (err) {
    console.error("Archivo no encontrado");
  }
}

async function analizarCarpeta(ruta) {
  const elementos = await fs.readdir(ruta);

  for (const nombre of elementos) {
    const info = await fs.stat(`${ruta}/${nombre}`);

    if (info.isFile()) {
      console.log(`📄 Archivo: ${nombre} | Tamaño: ${info.size} bytes`);
    } else if (info.isDirectory()) {
      console.log(`📁 Carpeta: ${nombre}`);
    }
  }
}

async function encontrarPalabra() {
  const palabraBusqueda = "hola";
  const carpeta = "./"; // Buscaremos en la carpeta actual

  if (!palabraBusqueda) {
    console.log("⚠️ Uso: node buscar.js <palabra>");
    process.exit(1);
  }

  try {
    // 2. Leemos todos los archivos de la carpeta
    const archivos = await fs.readdir(carpeta);

    console.log(`🔎 Buscando "${palabraBusqueda}" en la carpeta: ${carpeta}\n`);

    for (const archivo of archivos) {
      // Obtenemos info del archivo para saber si no es una carpeta
      const stats = await fs.stat(archivo);

      if (stats.isFile()) {
        const contenido = await fs.readFile(`${carpeta}/${archivo}`, "utf-8");

        // 3. Comprobamos si la palabra está en el contenido
        if (contenido.includes(palabraBusqueda)) {
          console.log(`✅ ¡Encontrada en!: ${archivo}`);
        }
      }
    }
  } catch (error) {
    console.error("❌ Hubo un error:", error.message);
  }
}

const createFiles = async () => {
  for (let i = 0; i < 10; i++) {
    await fs.writeFile(`file${i}.txt`, `contenido ${i}`);
  }
};
