import fs from "node:fs";

const readStream = fs.createReadStream("gigante.txt");

readStream.on("data", (chunk) => {
  console.log(chunk.toString());
  console.log(`procesando trozo de ${chunk.length} bytes`);
});

readStream.on("end", () => {
  console.log("🏁 Fin de la lectura sin saturar la RAM.");
});
