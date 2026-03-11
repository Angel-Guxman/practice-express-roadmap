import fs from "fs";
const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("❌ Por favor, proporciona al menos un archivo.");
  process.exit(1);
}

files.forEach((file) => {
  try {
    const data = fs.readFileSync(file, "utf-8");
    console.log(`--- Contenido de: ${file} ---`);
    console.log(data);
    console.log("\n");
  } catch (error) {
    console.error(`Error al leer el archivo ${file}: ${error.message}`);
  }
});
