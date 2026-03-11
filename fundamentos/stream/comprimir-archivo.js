import { pipeline } from "node:stream/promises";
import { createReadStream, createWriteStream } from "node:fs";
import { createGzip } from "node:zlib";

async function comprimirArchivo() {
  try {
    console.log("🤐 Comprimiendo el archivo gigante...");

    await pipeline(
      // 1. Origen: El archivo gigante de 500MB
      createReadStream("gigante.txt"),

      // 2. Transformación: Lo pasamos por el compresor Gzip
      createGzip(),

      // 3. Destino: El nuevo archivo comprimido
      createWriteStream("gigante.txt.gz"),
    );

    console.log(
      "✅ ¡Listo! Mira el tamaño de 'gigante.txt.gz' comparado con el original.",
    );
  } catch (err) {
    console.error("❌ Falló la compresión:", err.message);
  }
}

await comprimirArchivo();
