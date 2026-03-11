import fs from "node:fs/promises";
async function crearArchivoGigante() {
  const escritura = await fs.open("gigante.txt", "w");
  const contenido =
    "Este es un trozo de texto que se repetirá miles de veces. ".repeat(100);
  console.log("⏳ Generando archivo... esto puede tardar unos segundos.");

  // Escribimos 100,000 veces ese bloque de texto
  for (let i = 0; i < 100000; i++) {
    await escritura.write(contenido);
  }
  await escritura.close();
  console.log("✅ Archivo 'gigante.txt' creado con éxito.");
}
crearArchivoGigante();
